import type { Metadata } from 'next';
import MainContent from '@/components/demo/MainContent';
import { getLatestPosts } from '../../../lib/blog';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: '/en', languages: { de: '/', en: '/en', 'x-default': '/' } },
};

export default function EnglishHome() {
  return <MainContent locale="en" latestPosts={getLatestPosts(3)} />;
}
