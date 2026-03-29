export type SdkMode = "mock" | "bridge";

export type RuntimeUser = {
  id: string;
  role: string;
  publicCode?: string;
  username?: string;
  email?: string;
};

export type RuntimeContext = {
  appId: string;
  slug?: string;
  name?: string;
  environment: string;
  versionId: string;
  versionName?: string;
  entry?: string;
  user?: RuntimeUser;
  effectiveCapabilities?: string[];
  roles?: string[];
  collections?: string[];
};

export type MiniAppMemberRole = "OWNER" | "STAFF" | "CLIENT";
export type MiniAppMemberStatus = "ACTIVE" | "INACTIVE";

export type MiniAppMember = {
  id: string;
  userUuid: string;
  username?: string;
  email?: string;
  publicCode?: string;
  role: MiniAppMemberRole;
  status: MiniAppMemberStatus;
  createdAt?: string;
  updatedAt?: string;
};

export type CollectionRecord<T> = {
  id: string;
  data: T;
  createdAt?: string;
  updatedAt?: string;
};