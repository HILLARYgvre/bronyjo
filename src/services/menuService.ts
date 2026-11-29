import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  sanitizePlainText,
} from '../data/bronyjoData';
import {
  db,
  handleFirestoreError,
  isAuthorizedAdminUser,
  OperationType,
} from '../firebase';

const MENU_COLLECTION = 'menu_items';

const VALID_CATEGORIES: Exclude<MenuCategory, 'all'>[] = [
  'brownies',
  'cookies',
  'cheesecake',
  'hampers',
];

const VALID_BADGE_VARIANTS: MenuItem['badgeVariant'][] = [
  'primary',
  'tertiary',
  'secondary',
  'neutral',
  'pink',
  'dark-gold',
];

export interface MenuItemFormInput {
  category: Exclude<MenuCategory, 'all'>;
  name: string;
  orderName?: string;
  price: number;
  sizeLabel: string;
  badge: string;
  badgeVariant: MenuItem['badgeVariant'];
  description: string;
  tags: string[];
  imageUrl: string;
  imageAlt?: string;
  inStock: boolean;
}

function buildSafeId(name: string): string {
  const baseSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 46);
  const suffix = Date.now().toString(36).slice(-5);
  const id = `${baseSlug || 'menu-item'}-${suffix}`;
  return id.slice(0, 64);
}

const SAFE_RASTER_DATA_URI_RE =
  /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/;

function sanitizeMenuImageUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (SAFE_RASTER_DATA_URI_RE.test(trimmed)) {
    if (trimmed.length > 200000) {
      throw new Error('Ukuran foto terlalu besar. Maksimal 140 KB setelah kompresi.');
    }
    return trimmed;
  }
  if (/^https:\/\//i.test(trimmed) && trimmed.length <= 1000) {
    return trimmed;
  }
  throw new Error(
    'Foto harus berupa file unggahan (JPG/PNG/WebP) atau tautan https:// yang valid.'
  );
}

function sanitizeMenuPayload(input: MenuItemFormInput) {
  const category = VALID_CATEGORIES.includes(input.category)
    ? input.category
    : 'brownies';
  const badgeVariant = VALID_BADGE_VARIANTS.includes(input.badgeVariant)
    ? input.badgeVariant
    : 'primary';

  const name = sanitizePlainText(input.name, 100);
  if (name.length < 2) {
    throw new Error('Nama menu minimal 2 karakter.');
  }

  const orderName = sanitizePlainText(input.orderName || name, 120) || name;
  const price = Math.round(Number(input.price));
  if (!Number.isFinite(price) || price < 1000 || price > 50000000) {
    throw new Error('Harga harus antara Rp 1.000 hingga Rp 50.000.000.');
  }

  const sizeLabel = sanitizePlainText(input.sizeLabel, 60);
  if (sizeLabel.length < 1) {
    throw new Error('Ukuran atau porsi menu wajib diisi.');
  }

  const badge = sanitizePlainText(input.badge, 40) || 'Fresh Batch';
  const description = sanitizePlainText(input.description, 600);
  if (description.length < 5) {
    throw new Error('Deskripsi menu minimal 5 karakter.');
  }

  const tags = input.tags
    .map((t) => sanitizePlainText(t, 32))
    .filter((t) => t.length >= 1)
    .slice(0, 5);

  const imageUrl = sanitizeMenuImageUrl(input.imageUrl);
  const imageAlt = sanitizePlainText(input.imageAlt || name, 200) || name;

  return {
    category,
    name,
    orderName,
    price,
    sizeLabel,
    badge,
    badgeVariant,
    description,
    tags,
    imageUrl,
    imageAlt,
    inStock: Boolean(input.inStock),
  };
}

export function subscribeToMenuItems(
  onUpdate: (items: MenuItem[], fromDatabase: boolean) => void,
  onError?: (error: Error) => void
) {
  const q = query(collection(db, MENU_COLLECTION), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(MENU_ITEMS, false);
        return;
      }

      const items: MenuItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: typeof data.id === 'string' ? data.id : docSnap.id,
          category: VALID_CATEGORIES.includes(data.category)
            ? data.category
            : 'brownies',
          name: typeof data.name === 'string' ? data.name : '',
          orderName:
            typeof data.orderName === 'string' ? data.orderName : data.name || '',
          price: typeof data.price === 'number' ? data.price : 0,
          sizeLabel: typeof data.sizeLabel === 'string' ? data.sizeLabel : '',
          badge: typeof data.badge === 'string' ? data.badge : 'Menu',
          badgeVariant: VALID_BADGE_VARIANTS.includes(data.badgeVariant)
            ? data.badgeVariant
            : 'primary',
          description:
            typeof data.description === 'string' ? data.description : '',
          tags: Array.isArray(data.tags)
            ? data.tags.filter((t): t is string => typeof t === 'string')
            : [],
          imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
          imageAlt:
            typeof data.imageAlt === 'string' ? data.imageAlt : data.name || '',
          inStock: typeof data.inStock === 'boolean' ? data.inStock : true,
          sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 100,
        };
      });

      onUpdate(items, true);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, MENU_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function ensureInitialMenuSeeded(user: User): Promise<boolean> {
  if (!isAuthorizedAdminUser(user)) {
    throw new Error('Akses ditolak: akun Google belum terdaftar sebagai admin.');
  }

  try {
    const existing = await getDocs(collection(db, MENU_COLLECTION));
    if (!existing.empty) {
      return false;
    }

    const batch = writeBatch(db);
    for (const item of MENU_ITEMS) {
      const ref = doc(db, MENU_COLLECTION, item.id);
      batch.set(ref, {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });
    }
    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, MENU_COLLECTION);
  }
}

export async function toggleMenuItemStock(
  item: MenuItem,
  nextInStock: boolean,
  user: User
): Promise<void> {
  if (!isAuthorizedAdminUser(user)) {
    throw new Error('Akses ditolak: akun Google belum terdaftar sebagai admin.');
  }

  const path = `${MENU_COLLECTION}/${item.id}`;
  try {
    await updateDoc(doc(db, MENU_COLLECTION, item.id), {
      inStock: nextInStock,
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateMenuItemDetails(
  item: MenuItem,
  input: MenuItemFormInput,
  user: User
): Promise<void> {
  if (!isAuthorizedAdminUser(user)) {
    throw new Error('Akses ditolak: akun Google belum terdaftar sebagai admin.');
  }

  const sanitized = sanitizeMenuPayload(input);
  const path = `${MENU_COLLECTION}/${item.id}`;
  try {
    await updateDoc(doc(db, MENU_COLLECTION, item.id), {
      ...sanitized,
      sortOrder: item.sortOrder,
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createMenuItem(
  input: MenuItemFormInput,
  nextSortOrder: number,
  user: User
): Promise<string> {
  if (!isAuthorizedAdminUser(user)) {
    throw new Error('Akses ditolak: akun Google belum terdaftar sebagai admin.');
  }

  const sanitized = sanitizeMenuPayload(input);
  const id = buildSafeId(sanitized.name);
  const sortOrder = Math.max(0, Math.min(10000, Math.round(nextSortOrder)));
  const path = `${MENU_COLLECTION}/${id}`;

  try {
    await setDoc(doc(db, MENU_COLLECTION, id), {
      id,
      ...sanitized,
      sortOrder,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteMenuItem(itemId: string, user: User): Promise<void> {
  if (!isAuthorizedAdminUser(user)) {
    throw new Error('Akses ditolak: akun Google belum terdaftar sebagai admin.');
  }

  const path = `${MENU_COLLECTION}/${itemId}`;
  try {
    await deleteDoc(doc(db, MENU_COLLECTION, itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
