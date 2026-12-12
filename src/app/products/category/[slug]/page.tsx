import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryDetailView from "@/components/products/CategoryDetailView";
import { MAIN_CATEGORIES, ALL_PRODUCTS } from "@/data/productsData";
import { getDb } from "@/lib/homeData";

async function CategoryPageContent({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;

  let categories = MAIN_CATEGORIES;
  let products = ALL_PRODUCTS;

  try {
    const db = await getDb();
    if (db) {
      const dbCats = await db.collection("categories").find({}).toArray();
      if (dbCats && dbCats.length > 0) {
        categories = dbCats.map(({ _id, ...rest }: any) => rest);
      }
      const dbProds = await db.collection("products").find({}).toArray();
      if (dbProds && dbProds.length > 0) {
        products = dbProds.map(({ _id, ...rest }: any) => rest);
      }
    }
  } catch {
    // Fallback to static data
  }

  const category = categories.find((c) => c.id === slug);
  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.categoryId === category.id);
  const bannerImage =
    (category as any).bannerImage ||
    categoryProducts[0]?.image ||
    category.image ||
    "/Product/Kraft Packaging Showcase Banner.png";

  const faqs =
    Array.isArray((category as any).faqs) && (category as any).faqs.length > 0
      ? (category as any).faqs
      : [
          {
            id: "faq-1",
            q: `What ply options are available for ${category.title}?`,
            a: `We manufacture ${category.title.toLowerCase()} in 3-ply, 5-ply, and 7-ply configurations depending on your product weight and transit requirements.`,
          },
          {
            id: "faq-2",
            q: `Can ${category.title} be customized with our brand printing?`,
            a: `Yes, we offer custom dimensions, die-cut inserts, and multi-color flexo or offset printing tailored to your brand guidelines.`,
          },
          {
            id: "faq-3",
            q: `What is the minimum order quantity (MOQ) and lead time?`,
            a: `Standard MOQs start from 500 units depending on box size, with typical dispatch within 5–7 business days across India.`,
          },
        ];

  return (
    <CategoryDetailView
      category={category}
      products={categoryProducts}
      bannerImage={bannerImage}
      faqs={faqs}
    />
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#202A2E]">
      <Suspense fallback={null}>
        <Header />
      </Suspense>
      <main className="flex-1 flex flex-col">
        <Suspense fallback={null}>
          <CategoryPageContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
