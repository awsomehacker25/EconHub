import { seedCourses } from './lib/seedData';

console.log('Starting to seed database with courses...');

seedCourses()
  .then(() => {
    console.log('✅ Database seeded successfully!');
    console.log('You can now view courses in your application.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  });
