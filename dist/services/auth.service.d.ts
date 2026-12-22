export declare function registerNewUser(name: string, email: string, password: string): Promise<{
    user: any;
    accessToken: string;
}>;
export declare function loginUser(email: string, password: string): Promise<{
    userDataWithoutPassword: {
        id: any;
        name: any;
        email: any;
    };
    accessToken: string;
}>;
//# sourceMappingURL=auth.service.d.ts.map