import { z } from 'zod';
export declare const pageSchema: z.ZodPreprocess<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, unknown>;
export declare const limitSchema: z.ZodPreprocess<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, unknown>;
export declare const productIdSchema: z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>;
export declare const createNewProductSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    price: z.ZodCoercedNumber<unknown>;
    stock: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const updateProductSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    price: z.ZodCoercedNumber<unknown>;
    stock: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const updateProductFieldsSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    price: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    stock: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type ProductPatch = z.infer<typeof updateProductFieldsSchema>;
//# sourceMappingURL=products.schema.d.ts.map