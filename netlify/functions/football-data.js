exports.handler = async function handler(event) {
  const token=event.headers["x-auth-token"];
  const feed=event.queryStringParameters?.feed;

  if (!token) {
    return json(401,{message:"Missing API token"});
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
        "Cache-Control":"no-store"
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
