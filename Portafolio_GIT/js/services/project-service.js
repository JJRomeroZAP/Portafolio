const DATA_URL = './data/projects.json';

async function requestJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export class ProjectService {
  static async getAll() {
    return requestJSON(DATA_URL);
  }

  static async getById(id) {
    const projects = await this.getAll();
    return projects.find(project => project.id === id) ?? null;
  }

  static async getByCategory(category) {
    const projects = await this.getAll();
    return category === 'all' ? projects : projects.filter(project => project.category === category);
  }
}
