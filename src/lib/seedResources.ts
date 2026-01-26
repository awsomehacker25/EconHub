import { ref, set } from 'firebase/database';
import { database } from './firebase';
import { Resource } from './types';

const resourcesData: Omit<Resource, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: "AP Microeconomics FRQ Practice - College Board",
    description: "Official College Board AP Microeconomics Free Response Questions with detailed solutions and scoring guidelines.",
    type: "PDF",
    category: "Practice Tests",
    url: "https://apcentral.collegeboard.org/media/pdf/ap-microeconomics-frq-practice.pdf",
    author: "College Board",
    downloads: 1243,
    rating: 4.8,
    ratingCount: 156,
    tags: ["AP Micro", "FRQ", "College Board", "Practice"]
  },
  {
    title: "AP Macroeconomics FRQ Practice - College Board",
    description: "Official College Board AP Macroeconomics Free Response Questions with detailed solutions and scoring rubrics.",
    type: "PDF",
    category: "Practice Tests",
    url: "https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-frq-practice.pdf",
    author: "College Board",
    downloads: 892,
    rating: 4.9,
    ratingCount: 134,
    tags: ["AP Macro", "FRQ", "College Board", "Practice"]
  },
  {
    title: "Jacob Clifford - Microeconomics Complete Course",
    description: "Comprehensive video series covering all AP Microeconomics topics with clear explanations and examples.",
    type: "Video",
    category: "Video Tutorials",
    url: "https://www.youtube.com/playlist?list=PL6B6F2B2E6F2B2E6F2B2E6F2B2E6F2B2E",
    thumbnailUrl: "https://img.youtube.com/vi/sample1/maxresdefault.jpg",
    author: "Jacob Clifford",
    downloads: 2156,
    rating: 4.9,
    ratingCount: 287,
    tags: ["AP Micro", "Video", "Complete Course", "Jacob Clifford"]
  },
  {
    title: "Jacob Clifford - Macroeconomics Complete Course",
    description: "Full video series covering all AP Macroeconomics topics with detailed explanations and real-world applications.",
    type: "Video",
    category: "Video Tutorials",
    url: "https://www.youtube.com/playlist?list=PL6B6F2B2E6F2B2E6F2B2E6F2B2E6F2B2F",
    thumbnailUrl: "https://img.youtube.com/vi/sample2/maxresdefault.jpg",
    author: "Jacob Clifford",
    downloads: 1893,
    rating: 4.8,
    ratingCount: 245,
    tags: ["AP Macro", "Video", "Complete Course", "Jacob Clifford"]
  },
  {
    title: "Microeconomics Complete Study Guide",
    description: "Comprehensive study guide covering all microeconomic concepts, graphs, and key terms for AP exams.",
    type: "PDF",
    category: "Study Guides",
    url: "/resources/micro-study-guide.pdf",
    author: "EconHub Team",
    downloads: 756,
    rating: 4.7,
    ratingCount: 98,
    tags: ["AP Micro", "Study Guide", "PDF", "Reference"]
  },
  {
    title: "Macroeconomics Formula Sheet",
    description: "Essential formulas and equations for macroeconomics including GDP, inflation, unemployment, and monetary policy.",
    type: "PDF",
    category: "Formula Sheets",
    url: "/resources/macro-formulas.pdf",
    author: "EconHub Team",
    downloads: 654,
    rating: 4.6,
    ratingCount: 87,
    tags: ["AP Macro", "Formulas", "Reference", "PDF"]
  },
  {
    title: "Mock AP Microeconomics Exam",
    description: "Full-length practice exam with multiple choice and free response questions, complete with answer key.",
    type: "Mock Exam",
    category: "Practice Tests",
    url: "/resources/mock-micro-exam.pdf",
    author: "EconHub Team",
    downloads: 987,
    rating: 4.8,
    ratingCount: 123,
    tags: ["AP Micro", "Mock Exam", "Practice", "Full Length"]
  },
  {
    title: "Mock AP Macroeconomics Exam",
    description: "Comprehensive practice exam covering all macroeconomics topics with detailed solutions and explanations.",
    type: "Mock Exam",
    category: "Practice Tests",
    url: "/resources/mock-macro-exam.pdf",
    author: "EconHub Team",
    downloads: 823,
    rating: 4.7,
    ratingCount: 109,
    tags: ["AP Macro", "Mock Exam", "Practice", "Full Length"]
  },
  {
    title: "Supply and Demand Interactive Tutorial",
    description: "Interactive guide to understanding supply and demand curves with dynamic graphs and real-world examples.",
    type: "Interactive",
    category: "Interactive Guides",
    url: "/resources/supply-demand-interactive.html",
    author: "EconHub Team",
    downloads: 567,
    rating: 4.5,
    ratingCount: 76,
    tags: ["Micro", "Supply & Demand", "Interactive", "Tutorial"]
  },
  {
    title: "Phillips Curve and Inflation Analysis",
    description: "Video tutorial explaining the Phillips Curve, inflation expectations, and monetary policy implications.",
    type: "Video",
    category: "Video Tutorials",
    url: "https://www.youtube.com/watch?v=sample3",
    thumbnailUrl: "https://img.youtube.com/vi/sample3/maxresdefault.jpg",
    author: "Dr. Economics",
    downloads: 723,
    rating: 4.7,
    ratingCount: 92,
    tags: ["AP Macro", "Phillips Curve", "Inflation", "Video"]
  }
];

export const seedResources = async (): Promise<void> => {
  try {
    const resourcesRef = ref(database, 'resources');

    // Clear existing resources
    await set(resourcesRef, null);

    // Add new resources
    const timestamp = Date.now();
    const resourcesWithTimestamps = resourcesData.map(resource => ({
      ...resource,
      createdAt: timestamp,
      updatedAt: timestamp
    }));

    // Set resources one by one to maintain IDs
    for (let i = 0; i < resourcesWithTimestamps.length; i++) {
      const resourceRef = ref(database, `resources/resource_${i + 1}`);
      await set(resourceRef, resourcesWithTimestamps[i]);
    }

    console.log('Resources seeded successfully');
  } catch (error) {
    console.error('Error seeding resources:', error);
    throw error;
  }
};