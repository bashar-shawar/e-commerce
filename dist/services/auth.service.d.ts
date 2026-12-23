export declare function registerNewUser(name: string, email: string, password: string): Promise<{
    user: any;
    accessToken: string;
}>;
export declare function loginUser(email: string, password: string): Promise<{
    userDataWithoutPassword: {
        id: any;
        name: any;
        email: any;
        role: any;
    };
    accessToken: string;
}>;
export declare function getUser(userId: number): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=auth.service.d.ts.map