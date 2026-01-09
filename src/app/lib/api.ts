async function fetchArticles(section: string): Promise<SectionData> {
  try {
    const res = await fetch(
      `https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${API_KEY}`
    );

    const data = await res.json();

    if (!Array.isArray(data.results)) {
      return {
        section,
        articles: [],
        error: true,
        message: "Ingen resultater",
      };
    }

    return {
      section: section.toUpperCase(),
      articles: data.results.map((article: any) => ({
        title: article.title,
        abstract: article.abstract,
        image: article.multimedia?.[0]?.url ?? "",
      })),
    };
  } catch (error: any) {
    return {
      section,
      articles: [],
      error: true,
      message: error.message,
    };
  }
}
