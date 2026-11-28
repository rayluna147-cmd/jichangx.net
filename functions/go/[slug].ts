const AFFILIATE_WHITELIST: Record<string, string> = {
  guangnianti: "https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY",
  jilianyun: "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
  kuaili: "https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY",
  sujie: "https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w",
  edgenova: "https://wep.edgenovaaff.com/#/?code=4wmwcLDL",
  kexinyun: "https://everett7623.kosingaff.com//#/?code=4PQnpXx6",
};

export const onRequestGet = async (context: { params: { slug?: string } }) => {
  const slug = String(context.params.slug || "").toLowerCase();
  const target = AFFILIATE_WHITELIST[slug];
  if (!target) {
    return new Response("Unknown brand slug", { status: 404 });
  }
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};
