function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} is required but not set`);
  }
  return value;
}

export const config = {
  NEXT_PUBLIC_SUPABASE_URL: getEnvVar("NEXT_PUBLIC_SUPABASE_URL"),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: getEnvVar(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  ),
  NEXT_PUBLIC_BASE_URL: getEnvVar("NEXT_PUBLIC_BASE_URL"),
  GROQ_API_KEY: getEnvVar("GROQ_API_KEY"),
  HUGGINGFACEHUB_API_KEY: getEnvVar("HUGGINGFACEHUB_API_KEY"),
  TRIGGER_SECRET_KEY: getEnvVar("TRIGGER_SECRET_KEY"),
};
