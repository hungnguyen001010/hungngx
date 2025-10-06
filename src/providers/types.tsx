import type { IMenu, User } from "@/app/interfaces/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import * as author from "@/models/author";
import { IStatus } from "@/models/types";
import { IPartnerLogo, ISidebar, IWebSetting } from "@/models/websetting";

// eslint-disable-next-line no-unused-vars
export type ResetPassword = (args: { password: string; passwordConfirm: string; token: string }) => Promise<User>;

export type ForgotPassword = (args: { email: string }) => Promise<User>; // eslint-disable-line no-unused-vars

export type Create = (args: { email: string; password: string; firstName: string; lastName: string }) => Promise<User>; // eslint-disable-line no-unused-vars

export type Login = (args: { email: string; password: string }) => Promise<User>; // eslint-disable-line no-unused-vars

export type Logout = () => Promise<void>;

export type TargetOpen = "_self" | "_blank" | "_router";

export type WebDomainType = (typeof MAP_WEB_DOMAIN)[keyof typeof MAP_WEB_DOMAIN];

export interface AuthContext {
    profile?: author.IAuthor | null;
    statusUser?: IStatus | null;
    isMobile: boolean;
    lang: string;
    isLogin: boolean;
    setLang: (lang: string | null) => void;
    t: (key: string, def?: string) => string;
    useTranslate: (key: string, def?: string) => string;
    useRedirectPermisson: (type: WebDomainType, url: string, target?: TargetOpen) => void;
    useActionPermisson: (url: string, callback?: () => any) => void;
    usePopupShareLink: (url: string, hashtag?: string[]) => void;
    useOpen: (type: WebDomainType, url: string, target?: TargetOpen) => void;
    getLink: (type: WebDomainType, url: string, target?: TargetOpen) => string;
    getStatic: (url: string) => string;
    gotoHome: (target?: TargetOpen) => void;
    gotoHappy: (target?: TargetOpen) => void;
    gotoLogin: (target?: TargetOpen) => void;

    // logout: Logout
    // login: Login
    // create: Create
    // resetPassword: ResetPassword
    // forgotPassword: ForgotPassword
}

export interface SettingContext {
    setting: IWebSetting;
    sidebar: ISidebar[];
    footer: IMenu[];
    menu: IMenu[];
    partnerLogo: IPartnerLogo[];
}
