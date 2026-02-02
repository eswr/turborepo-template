/**
 * Storage helpers for Supabase Storage
 */

import type { SupabaseClient } from "../clients/factory";
import { StorageError } from "../errors/errors";

/**
 * Upload options
 */
export interface UploadOptions {
  /** Content type */
  contentType?: string;
  /** Cache control header */
  cacheControl?: string;
  /** Upsert (replace if exists) */
  upsert?: boolean;
  /** Duplicate handling */
  duplex?: string;
}

/**
 * Signed URL options
 */
export interface SignedUrlOptions {
  /** Expiration time in seconds */
  expiresIn?: number;
  /** Download filename */
  download?: string | boolean;
  /** Transform options (for images) */
  transform?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: "origin";
  };
}

/**
 * Upload result
 */
export interface UploadResult {
  /** File path in bucket */
  path: string;
  /** Full URL (if public bucket) */
  fullPath?: string;
}

/**
 * Signed URL result
 */
export interface SignedUrlResult {
  /** Signed URL */
  signedUrl: string;
  /** Path to file */
  path: string;
}

/**
 * Storage helpers
 */
export interface StorageHelpers {
  /**
   * Upload a file
   */
  upload(
    bucket: string,
    path: string,
    file: File | Blob | Buffer | ArrayBuffer,
    options?: UploadOptions,
  ): Promise<UploadResult>;

  /**
   * Get a signed URL for private file access
   */
  getSignedUrl(
    bucket: string,
    path: string,
    options?: SignedUrlOptions,
  ): Promise<SignedUrlResult>;

  /**
   * Get signed URLs for multiple files
   */
  getSignedUrls(
    bucket: string,
    paths: string[],
    options?: SignedUrlOptions,
  ): Promise<SignedUrlResult[]>;

  /**
   * Get public URL (for public buckets)
   */
  getPublicUrl(bucket: string, path: string): string;

  /**
   * Remove files
   */
  remove(bucket: string, paths: string[]): Promise<void>;

  /**
   * List files in a folder
   */
  list(
    bucket: string,
    folder?: string,
    options?: { limit?: number; offset?: number },
  ): Promise<{ name: string; id: string; metadata: Record<string, unknown> }[]>;

  /**
   * Move/rename a file
   */
  move(bucket: string, fromPath: string, toPath: string): Promise<void>;

  /**
   * Copy a file
   */
  copy(bucket: string, fromPath: string, toPath: string): Promise<void>;

  /**
   * Download a file
   */
  download(bucket: string, path: string): Promise<Blob>;
}

/**
 * Create storage helpers
 *
 * @param client - Supabase client
 * @returns Storage helper object
 *
 * @example
 * ```typescript
 * const store = storage(client);
 *
 * // Upload file
 * const { path } = await store.upload('avatars', 'user-123/avatar.png', file, {
 *   contentType: 'image/png',
 *   upsert: true,
 * });
 *
 * // Get signed URL
 * const { signedUrl } = await store.getSignedUrl('avatars', path, {
 *   expiresIn: 3600,
 * });
 *
 * // Delete file
 * await store.remove('avatars', [path]);
 * ```
 */
export function storage(client: SupabaseClient): StorageHelpers {
  return {
    async upload(bucket, path, file, options = {}) {
      const { data, error } = await client.storage
        .from(bucket)
        .upload(path, file, {
          contentType: options.contentType,
          cacheControl: options.cacheControl ?? "3600",
          upsert: options.upsert ?? false,
        });

      if (error) {
        throw new StorageError(error.message, "UPLOAD_FAILED", error);
      }

      return {
        path: data.path,
        fullPath: data.fullPath,
      };
    },

    async getSignedUrl(bucket, path, options = {}) {
      const { data, error } = await client.storage
        .from(bucket)
        .createSignedUrl(path, options.expiresIn ?? 3600, {
          download: options.download,
          transform: options.transform,
        });

      if (error) {
        throw new StorageError(error.message, "SIGNED_URL_FAILED", error);
      }

      return {
        signedUrl: data.signedUrl,
        path,
      };
    },

    async getSignedUrls(bucket, paths, options = {}) {
      const { data, error } = await client.storage
        .from(bucket)
        .createSignedUrls(paths, options.expiresIn ?? 3600, {
          download: options.download ?? false,
        });

      if (error) {
        throw new StorageError(error.message, "SIGNED_URLS_FAILED", error);
      }

      return data.map((item, index) => ({
        signedUrl: item.signedUrl,
        path: paths[index],
      }));
    },

    getPublicUrl(bucket, path) {
      const { data } = client.storage.from(bucket).getPublicUrl(path);
      return data.publicUrl;
    },

    async remove(bucket, paths) {
      const { error } = await client.storage.from(bucket).remove(paths);

      if (error) {
        throw new StorageError(error.message, "DELETE_FAILED", error);
      }
    },

    async list(bucket, folder = "", options = {}) {
      const { data, error } = await client.storage.from(bucket).list(folder, {
        limit: options.limit ?? 100,
        offset: options.offset ?? 0,
      });

      if (error) {
        throw new StorageError(error.message, "LIST_FAILED", error);
      }

      return data.map((file) => ({
        name: file.name,
        id: file.id,
        metadata: file.metadata ?? {},
      }));
    },

    async move(bucket, fromPath, toPath) {
      const { error } = await client.storage
        .from(bucket)
        .move(fromPath, toPath);

      if (error) {
        throw new StorageError(error.message, "MOVE_FAILED", error);
      }
    },

    async copy(bucket, fromPath, toPath) {
      const { error } = await client.storage
        .from(bucket)
        .copy(fromPath, toPath);

      if (error) {
        throw new StorageError(error.message, "COPY_FAILED", error);
      }
    },

    async download(bucket, path) {
      const { data, error } = await client.storage.from(bucket).download(path);

      if (error) {
        throw new StorageError(error.message, "DOWNLOAD_FAILED", error);
      }

      return data;
    },
  };
}
