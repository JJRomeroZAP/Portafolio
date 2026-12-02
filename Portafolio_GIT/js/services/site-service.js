const DATA_URL = './data/site.json';

async function requestJSON(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export class SiteService {
  static async getSite() {
    return requestJSON(DATA_URL);
  }

  static async getMedia() {
    const site = await this.getSite();
    return site.media || {};
  }
}
