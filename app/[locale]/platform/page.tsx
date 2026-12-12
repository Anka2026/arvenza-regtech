export const runtime = 'edge';

import { permanentRedirect } from "next/navigation";

/** The Platform hub merged into Solutions; module routes under /platform/* remain. */
export default async function PlatformPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  permanentRedirect(`/${locale}/solutions`);
}
