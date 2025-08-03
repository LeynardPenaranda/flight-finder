export async function getImages(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`
    );

    if (!res.ok) throw new Error("Failed to fetch the image");

    const data = await res.json();
    return data?.results?.[0]?.urls?.small || null; // ✅ return image URL directly
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("getImages error:", error);
    return null;
  }
}
