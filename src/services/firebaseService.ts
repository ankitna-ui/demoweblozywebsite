import { ref, set, get, child } from "firebase/database";
import { db } from "../lib/firebase";
import { DEMO_LINKS } from "../constants";

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  result: string;
  image: string;
  description: string;
  results: string[];
  fullStory: {
    challenge: string;
    solution: string;
    impact: string;
  };
}

export interface Demo {
  id: string;
  title: string;
  category: string;
  url: string;
  image: string;
  description: string;
  results: string[];
  fullStory: {
    challenge: string;
    solution: string;
    impact: string;
  };
}

export interface GlobalSettings {
  companyName: string;
  logo: string;
  footer: {
    description: string;
    links: { label: string; href: string }[];
    socials: { platform: string; href: string }[];
    copyright: string;
  };
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  mapUrl: string;
}

export const firebaseService = {
  async seedData() {
    // Using existing DEMO_LINKS as the source for demos
    const demos: Demo[] = DEMO_LINKS;

    // Derived case studies from demos for consistency
    const caseStudies: CaseStudy[] = DEMO_LINKS.map(demo => ({
      id: `cs-${demo.id}`,
      title: demo.title,
      client: demo.category + " Client",
      category: demo.category,
      result: demo.results[0],
      image: demo.image,
      description: demo.description,
      results: demo.results,
      fullStory: demo.fullStory
    }));

    const globalSettings: GlobalSettings = {
      companyName: "Weblozy",
      logo: "https://picsum.photos/seed/logo/200/200",
      footer: {
        description: "Transforming businesses through intelligent automation and custom software solutions.",
        links: [
          { label: "Home", href: "/" },
          { label: "Demos", href: "/demo" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Contact", href: "/contact" }
        ],
        socials: [
          { platform: "Twitter", href: "#" },
          { platform: "LinkedIn", href: "#" },
          { platform: "GitHub", href: "#" }
        ],
        copyright: "© 2024 Weblozy. All rights reserved."
      }
    };

    const contactInfo: ContactInfo = {
      email: "hello@weblozy.com",
      phone: "+1 (555) 000-0000",
      address: "123 Automation Way, Tech City, TC 12345",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d-122.41941548468254!3d37.77492957975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050c62!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1625164523456!5m2!1sen!2sus"
    };

    await set(ref(db, 'caseStudies'), caseStudies);
    await set(ref(db, 'demos'), demos);
    await set(ref(db, 'globalSettings'), globalSettings);
    await set(ref(db, 'contactInfo'), contactInfo);
    return { success: true };
  },

  async getGlobalSettings(): Promise<GlobalSettings> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, 'globalSettings'));
    if (snapshot.exists()) return snapshot.val();
    return {
      companyName: "Weblozy",
      logo: "",
      footer: { description: "", links: [], socials: [], copyright: "" }
    };
  },

  async updateGlobalSettings(settings: GlobalSettings) {
    await set(ref(db, 'globalSettings'), settings);
  },

  async getContactInfo(): Promise<ContactInfo> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, 'contactInfo'));
    if (snapshot.exists()) return snapshot.val();
    return { email: "", phone: "", address: "", mapUrl: "" };
  },

  async updateContactInfo(info: ContactInfo) {
    await set(ref(db, 'contactInfo'), info);
  },

  async getCaseStudies(): Promise<CaseStudy[]> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, 'caseStudies'));
    if (snapshot.exists()) {
      const val = snapshot.val();
      return Array.isArray(val) ? val : Object.values(val);
    }
    return [];
  },

  async getDemos(): Promise<Demo[]> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, 'demos'));
    if (snapshot.exists()) {
      const val = snapshot.val();
      return Array.isArray(val) ? val : Object.values(val);
    }
    return [];
  },

  async updateDemo(id: string, data: Partial<Demo>) {
    const demos = await this.getDemos();
    const updatedDemos = demos.map(d => d.id === id ? { ...d, ...data } : d);
    await set(ref(db, 'demos'), updatedDemos);
  },

  async deleteDemo(id: string) {
    const demos = await this.getDemos();
    const filteredDemos = demos.filter(d => d.id !== id);
    await set(ref(db, 'demos'), filteredDemos);
  },

  async addDemo(demo: Demo) {
    const demos = await this.getDemos();
    await set(ref(db, 'demos'), [...demos, demo]);
  },

  async updateCaseStudy(id: string, data: Partial<CaseStudy>) {
    const studies = await this.getCaseStudies();
    const updatedStudies = studies.map(s => s.id === id ? { ...s, ...data } : s);
    await set(ref(db, 'caseStudies'), updatedStudies);
  },

  async deleteCaseStudy(id: string) {
    const studies = await this.getCaseStudies();
    const filteredStudies = studies.filter(s => s.id !== id);
    await set(ref(db, 'caseStudies'), filteredStudies);
  },

  async addCaseStudy(study: CaseStudy) {
    const studies = await this.getCaseStudies();
    await set(ref(db, 'caseStudies'), [...studies, study]);
  },

  async getAdmins(): Promise<string[]> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, 'admins'));
    if (snapshot.exists()) {
      const val = snapshot.val();
      return Array.isArray(val) ? val : Object.values(val);
    }
    // Default admin UID if none exists
    return ['IvPPf9Kj3WVXiBjgtbXY2dEsSyv1'];
  },

  async addAdmin(uid: string) {
    const admins = await this.getAdmins();
    if (!admins.includes(uid)) {
      await set(ref(db, 'admins'), [...admins, uid]);
    }
  },

  async removeAdmin(uid: string) {
    const admins = await this.getAdmins();
    const filteredAdmins = admins.filter(a => a !== uid);
    await set(ref(db, 'admins'), filteredAdmins);
  }
};
