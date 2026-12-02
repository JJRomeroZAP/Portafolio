const SITE_URL = './data/site.json';

export class LogoService {
  static async getLogo() {
    const response = await fetch(SITE_URL);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const site = await response.json();
    return site.logo;
  }
}
