exports.handler = async function handler(event) {
  const token=process.env.FOOTBALL_DATA_TOKEN;
  const feed=event.queryStringParameters?.feed;

  if (!token) {
    return json(503,{message:"Automatic results are not configured yet"});
  }
  if (feed !== "matches" && feed !== "scorers") {
    return json(400,{message:"Unknown football-data feed"});
  }

  const suffix=feed === "matches" ? "matches" : "scorers?limit=100";
  try {
    const response=await fetch(`https://api.football-data.org/v4/competitions/WC/${suffix}`,{
      headers:{"X-Auth-Token":token}
    });
    const body=await response.text();
    return {
      statusCode:response.status,
      headers:{
        "Content-Type":response.headers.get("content-type") || "application/json",
        "Cache-Control":"public, max-age=60, s-maxage=600, stale-while-revalidate=3600",
        "Netlify-CDN-Cache-Control":"public, durable, s-maxage=600, stale-while-revalidate=3600"
      },
      body
    };
  } catch {
    return json(502,{message:"The football results service could not be reached"});
  }
};

function json(statusCode,body) {
  return {
    statusCode,
    headers:{"Content-Type":"application/json","Cache-Control":"no-store"},
    body:JSON.stringify(body)
  };
}
