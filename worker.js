export default {
  async fetch(request) {
    const url = new URL(request.url);
    const targetUrl = url.searchParams.get("url");

    if (!targetUrl) {
      return new Response("Missing URL parameter", { status: 400 });
    }

    // 1. Header Penyamaran (Penting agar tidak diblokir CCTV Palembang)
    const fakeHeaders = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Referer": "https://palembang.go.id/",
      "Origin": "https://palembang.go.id"
    };

    // 2. Fetch data asli
    try {
      const response = await fetch(targetUrl, {
        headers: fakeHeaders
      });

      // 3. Buat Response baru agar kita bisa atur CORS (Agar bisa diputar di web Anda)
      const newResponse = new Response(response.body, response);
      
      newResponse.headers.set("Access-Control-Allow-Origin", "*");
      newResponse.headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
      
      return newResponse;

    } catch (e) {
      return new Response("Error fetching content", { status: 500 });
    }
  }
};
