export interface RpcRequest {
  url: string;
  method: "GET" | "POST";
  body?: string;
}

export interface RpcResponse {
  status: number;
  body: string;
}

export interface FolderLocation {
  id: string;
  label: string;
  path: string;
  activePath: string;
  editable: boolean;
  description?: string;
}

export interface FolderSnapshot {
  folders: FolderLocation[];
  restartRequired: boolean;
}

export type UpdateStatus =
  | "disabled"
  | "idle"
  | "checking"
  | "current"
  | "available"
  | "downloading"
  | "downloaded"
  | "installing"
  | "error";

export interface UpdateState {
  version: string;
  status: UpdateStatus;
  availableVersion?: string;
  message: string;
}

export interface DesktopServerOptions {
  applicationDirectory: string;
  rendererDirectory?: string;
  development?: boolean;
  origin: string;
  capability: string;
  getIdentityId: () => string | null;
}

export interface UserProfileIdentity {
  id: string;
  name: string;
  username?: string;
  email?: string;
  image?: string;
  emailVerified?: boolean;
}

export interface UserProfileCache {
  ssoUserId: string;
  name: string;
  username: string | null;
  email: string | null;
  image: string | null;
  emailVerified: boolean | null;
  createdAt: number;
  syncedAt: number;
}

export interface DesktopRequestContext extends DesktopServerOptions {
  receiveAuthCallback: (url: string) => boolean;
  getUserProfile: (identityId: string) => UserProfileCache | null;
}
