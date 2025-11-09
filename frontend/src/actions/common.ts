"use server";
import { revalidateTag } from "next/cache";

const clearCache = async (tag: string) => { revalidateTag(tag); };

export default clearCache;