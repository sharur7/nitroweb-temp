import { redirect } from 'next/navigation';

/** Legacy route — new experience lives at /pass */
export default function CreatorPassPage() {
  redirect('/pass');
}
