export const MONGO_OBJECT_ID = /^[a-f0-9]{24}$/i;

export function isMongoObjectId(value: string): boolean {
  return MONGO_OBJECT_ID.test(value);
}
