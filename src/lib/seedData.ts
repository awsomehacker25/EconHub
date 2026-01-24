import { ref, set } from 'firebase/database';
import { database } from './firebase';
import { Course } from './types';

const coursesData: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: "Microeconomics",
    description: "Study consumer behavior, market structures, and the allocation of resources in individual markets.",
    icon: "TrendingUp",
    color: "bg-blue-50 text-blue-600",
    level: "Intermediate",
    duration: "8 weeks",
    lessonCount: 24,
    enrolled: 1247,
    category: "Core Economics",
    lessons: [
      {
        id: "micro-1",
        title: "Introduction to Microeconomics",
        description: "Learn the fundamental concepts of microeconomics and consumer choice theory.",
        duration: 45,
        content: "# Introduction to Microeconomics\n\nMicroeconomics is the study of how individuals and firms make decisions...",
        order: 1
      },
      {
        id: "micro-2",
        title: "Supply and Demand",
        description: "Understand the forces that determine prices and quantities in markets.",
        duration: 50,
        content: "# Supply and Demand\n\nThe supply and demand model is the foundation of market economics...",
        order: 2
      },
      {
        id: "micro-3",
        title: "Market Equilibrium",
        description: "Analyze how markets reach equilibrium and respond to changes.",
        duration: 40,
        content: "# Market Equilibrium\n\nMarket equilibrium occurs when supply equals demand...",
        order: 3
      },
      {
        id: "micro-4",
        title: "Elasticity",
        description: "Measure how responsive quantity demanded or supplied is to price changes.",
        duration: 55,
        content: "# Elasticity\n\nElasticity measures the responsiveness of one variable to changes in another...",
        order: 4
      }
    ]
  },
  {
    title: "Macroeconomics",
    description: "Understand national economies, GDP, inflation, unemployment, and fiscal & monetary policies.",
    icon: "Calculator",
    color: "bg-green-50 text-green-600",
    level: "Intermediate",
    duration: "10 weeks",
    lessonCount: 28,
    enrolled: 982,
    category: "Core Economics",
    lessons: [
      {
        id: "macro-1",
        title: "Introduction to Macroeconomics",
        description: "Overview of macroeconomic concepts and the circular flow of income.",
        duration: 45,
        content: "# Introduction to Macroeconomics\n\nMacroeconomics studies the economy as a whole...",
        order: 1
      },
      {
        id: "macro-2",
        title: "Measuring Economic Performance",
        description: "Learn about GDP, GNP, and other measures of economic output.",
        duration: 50,
        content: "# Measuring Economic Performance\n\nGross Domestic Product (GDP) is the total value of all goods and services...",
        order: 2
      },
      {
        id: "macro-3",
        title: "Inflation and Unemployment",
        description: "Understand the causes and consequences of inflation and unemployment.",
        duration: 55,
        content: "# Inflation and Unemployment\n\nInflation is the sustained increase in the general price level...",
        order: 3
      }
    ]
  },
  {
    title: "Econometrics",
    description: "Learn statistical methods for testing hypotheses and forecasting future economic trends.",
    icon: "Target",
    color: "bg-purple-50 text-purple-600",
    level: "Advanced",
    duration: "12 weeks",
    lessonCount: 20,
    enrolled: 756,
    category: "Advanced Topics",
    lessons: [
      {
        id: "econ-1",
        title: "Introduction to Econometrics",
        description: "Learn the basics of statistical analysis in economics.",
        duration: 60,
        content: "# Introduction to Econometrics\n\nEconometrics combines economics, mathematics, and statistics...",
        order: 1
      },
      {
        id: "econ-2",
        title: "Simple Linear Regression",
        description: "Understand the fundamentals of regression analysis.",
        duration: 65,
        content: "# Simple Linear Regression\n\nLinear regression models the relationship between variables...",
        order: 2
      }
    ]
  },
  {
    title: "International Trade",
    description: "Explore global markets, trade policies, exchange rates, and international economic relations.",
    icon: "Users",
    color: "bg-orange-50 text-orange-600",
    level: "Intermediate",
    duration: "6 weeks",
    lessonCount: 18,
    enrolled: 543,
    category: "Applied Economics",
    lessons: [
      {
        id: "trade-1",
        title: "Comparative Advantage",
        description: "Understand why countries trade and the benefits of specialization.",
        duration: 45,
        content: "# Comparative Advantage\n\nComparative advantage explains the basis for international trade...",
        order: 1
      },
      {
        id: "trade-2",
        title: "Trade Policies and Tariffs",
        description: "Examine the effects of trade barriers and protectionism.",
        duration: 50,
        content: "# Trade Policies and Tariffs\n\nTariffs are taxes on imported goods...",
        order: 2
      }
    ]
  },
  {
    title: "Development Economics",
    description: "Examine economic growth, poverty reduction, and development strategies in emerging markets.",
    icon: "Library",
    color: "bg-pink-50 text-pink-600",
    level: "Advanced",
    duration: "9 weeks",
    lessonCount: 22,
    enrolled: 678,
    category: "Specialized Fields",
    lessons: [
      {
        id: "dev-1",
        title: "Economic Growth Theory",
        description: "Learn about the determinants of long-run economic growth.",
        duration: 60,
        content: "# Economic Growth Theory\n\nEconomic growth is the increase in productive capacity...",
        order: 1
      },
      {
        id: "dev-2",
        title: "Poverty and Inequality",
        description: "Analyze the causes and consequences of poverty and income inequality.",
        duration: 55,
        content: "# Poverty and Inequality\n\nPoverty is a multidimensional phenomenon...",
        order: 2
      }
    ]
  },
  {
    title: "Game Theory",
    description: "Analyze strategic decision-making, Nash equilibrium, and competitive behavior in economics.",
    icon: "Brain",
    color: "bg-indigo-50 text-indigo-600",
    level: "Advanced",
    duration: "7 weeks",
    lessonCount: 16,
    enrolled: 432,
    category: "Advanced Topics",
    lessons: [
      {
        id: "game-1",
        title: "Introduction to Game Theory",
        description: "Learn the basics of strategic interaction and rational decision-making.",
        duration: 50,
        content: "# Introduction to Game Theory\n\nGame theory is the study of strategic decision-making...",
        order: 1
      },
      {
        id: "game-2",
        title: "Nash Equilibrium",
        description: "Understand the concept of Nash equilibrium and its applications.",
        duration: 60,
        content: "# Nash Equilibrium\n\nNash equilibrium is a stable state where no player wants to deviate...",
        order: 2
      }
    ]
  },
  {
    title: "Environmental Economics",
    description: "Study the economic aspects of environmental issues and sustainable development policies.",
    icon: "Award",
    color: "bg-teal-50 text-teal-600",
    level: "Intermediate",
    duration: "8 weeks",
    lessonCount: 20,
    enrolled: 345,
    category: "Applied Economics",
    lessons: [
      {
        id: "env-1",
        title: "Externalities and Market Failure",
        description: "Learn how environmental problems arise from market failures.",
        duration: 45,
        content: "# Externalities and Market Failure\n\nExternalities occur when economic activities affect third parties...",
        order: 1
      },
      {
        id: "env-2",
        title: "Environmental Policy Tools",
        description: "Examine different approaches to environmental regulation.",
        duration: 50,
        content: "# Environmental Policy Tools\n\nGovernments use various tools to address environmental issues...",
        order: 2
      }
    ]
  },
  {
    title: "Behavioral Economics",
    description: "Explore how psychological factors influence economic decision-making and market behavior.",
    icon: "BookOpen",
    color: "bg-yellow-50 text-yellow-600",
    level: "Intermediate",
    duration: "6 weeks",
    lessonCount: 18,
    enrolled: 567,
    category: "Specialized Fields",
    lessons: [
      {
        id: "behav-1",
        title: "Bounded Rationality",
        description: "Understand how cognitive limitations affect decision-making.",
        duration: 45,
        content: "# Bounded Rationality\n\nHumans have limited cognitive abilities and often use mental shortcuts...",
        order: 1
      },
      {
        id: "behav-2",
        title: "Heuristics and Biases",
        description: "Explore common cognitive biases that influence economic choices.",
        duration: 50,
        content: "# Heuristics and Biases\n\nHeuristics are mental shortcuts that simplify decision-making...",
        order: 2
      }
    ]
  }
];

export const seedCourses = async () => {
  try {
    const timestamp = Date.now();
    
    for (const courseData of coursesData) {
      const coursesRef = ref(database, 'courses');
      const newCourseRef = ref(database, `courses/${courseData.title.toLowerCase().replace(/\s+/g, '-')}`);
      
      await set(newCourseRef, {
        ...courseData,
        createdAt: timestamp,
        updatedAt: timestamp
      });
      
      console.log(`Added course: ${courseData.title}`);
    }
    
    console.log('All courses seeded successfully!');
  } catch (error) {
    console.error('Error seeding courses:', error);
    throw error;
  }
};
