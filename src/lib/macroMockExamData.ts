// AP Macroeconomics Mock Exam Questions Database
// 60 unique questions covering all 6 units for the full mock exam
// These are completely different from the MCQ practice questions

export const macroMockExamQuestions = [
  // Unit 1: Basic Economic Concepts (10 questions)
  {
    id: 'mock-1',
    question: 'Which of the following best illustrates the concept of scarcity?',
    options: [
      'Having unlimited resources to satisfy all wants',
      'The inability to satisfy all human wants with limited resources',
      'Having enough resources to satisfy basic needs only',
      'The ability to produce goods without any cost'
    ],
    correctAnswer: 1,
    explanation: 'Scarcity refers to the fundamental economic problem of limited resources and unlimited wants.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-2',
    question: 'A production possibilities frontier shows',
    options: [
      'The maximum output combinations possible with unlimited resources',
      'The minimum output combinations required for economic growth',
      'The maximum output combinations possible with available resources and technology',
      'The average output combinations in an economy over time'
    ],
    correctAnswer: 2,
    explanation: 'The PPF shows the maximum combinations of goods and services that can be produced with available resources and technology.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-3',
    question: 'Which of the following would cause the production possibilities frontier to shift outward?',
    options: [
      'A decrease in the unemployment rate',
      'A decrease in consumer spending',
      'Technological advancement',
      'A decrease in the money supply'
    ],
    correctAnswer: 2,
    explanation: 'Technological advancement increases productive capacity, shifting the PPF outward.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-4',
    question: 'The opportunity cost of a decision is',
    options: [
      'The monetary payment made for a good or service',
      'The value of the next best alternative that is forgone',
      'The total cost of production including all expenses',
      'The difference between total revenue and total cost'
    ],
    correctAnswer: 1,
    explanation: 'Opportunity cost is the value of the next best alternative that must be given up when making a choice.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-5',
    question: 'Which of the following is considered a factor of production?',
    options: [
      'Money',
      'Interest rates',
      'Entrepreneurship',
      'Consumer preferences'
    ],
    correctAnswer: 2,
    explanation: 'Entrepreneurship is one of the four factors of production: land, labor, capital, and entrepreneurship.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-6',
    question: 'A point inside the production possibilities frontier represents',
    options: [
      'Efficient use of all available resources',
      'Inefficient use of resources or unemployment',
      'Economic growth over time',
      'Technological progress'
    ],
    correctAnswer: 1,
    explanation: 'Points inside the PPF represent inefficient resource use or unemployment of available resources.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-7',
    question: 'According to the theory of comparative advantage, countries should',
    options: [
      'Produce all goods they can produce more efficiently than others',
      'Specialize in producing goods they can make at the lowest opportunity cost',
      'Avoid international trade to protect domestic industries',
      'Impose tariffs on all imported goods'
    ],
    correctAnswer: 1,
    explanation: 'Comparative advantage suggests countries should specialize in goods where they have the lowest opportunity cost.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-8',
    question: 'The slope of the production possibilities frontier represents',
    options: [
      'The rate of economic growth',
      'The opportunity cost of producing additional units',
      'The level of technology in the economy',
      'The amount of resources available'
    ],
    correctAnswer: 1,
    explanation: 'The slope of the PPF shows the opportunity cost of producing one good in terms of the other.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-9',
    question: 'Which of the following would NOT cause a shift in the production possibilities frontier?',
    options: [
      'Discovery of new natural resources',
      'Advances in technology',
      'Changes in consumer tastes and preferences',
      'Increases in the labor force'
    ],
    correctAnswer: 2,
    explanation: 'Changes in consumer preferences affect what is demanded but do not shift the PPF, which represents production capabilities.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'mock-10',
    question: 'Economic efficiency occurs when',
    options: [
      'All resources are fully employed in production',
      'Society is producing on its production possibilities frontier',
      'There is no government intervention in the economy',
      'Prices are perfectly stable'
    ],
    correctAnswer: 1,
    explanation: 'Economic efficiency is achieved when society produces on its PPF, using all available resources effectively.',
    unit: 'Unit 1: Basic Economic Concepts'
  },

  // Unit 2: Economic Indicators and Business Cycle (10 questions)
  {
    id: 'mock-11',
    question: 'Gross Domestic Product (GDP) measures',
    options: [
      'The total income earned by all citizens in a country',
      'The total market value of all final goods and services produced within a country in a year',
      'The total value of all goods and services exported by a country',
      'The total wealth owned by residents of a country'
    ],
    correctAnswer: 1,
    explanation: 'GDP measures the total market value of all final goods and services produced within a country\'s borders in a specific time period.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-12',
    question: 'The unemployment rate is calculated as',
    options: [
      'Number of unemployed divided by total population',
      'Number of unemployed divided by labor force',
      'Labor force divided by total population',
      'Employed divided by labor force'
    ],
    correctAnswer: 1,
    explanation: 'The unemployment rate equals the number of unemployed people divided by the labor force, multiplied by 100.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-13',
    question: 'Frictional unemployment occurs when',
    options: [
      'Workers lose their jobs due to economic downturns',
      'Workers are between jobs or entering the workforce',
      'Workers\' skills no longer match available jobs',
      'The economy is operating below full employment'
    ],
    correctAnswer: 1,
    explanation: 'Frictional unemployment is temporary unemployment that occurs when workers are between jobs or entering the labor force.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-14',
    question: 'Real GDP differs from nominal GDP in that real GDP',
    options: [
      'Includes only goods but not services',
      'Is adjusted for changes in the price level',
      'Measures only domestic production',
      'Excludes government spending'
    ],
    correctAnswer: 1,
    explanation: 'Real GDP is calculated using constant prices from a base year, while nominal GDP uses current prices.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-15',
    question: 'The business cycle consists of alternating periods of',
    options: [
      'Inflation and deflation',
      'Economic expansion and contraction',
      'High employment and low employment',
      'Price stability and price fluctuations'
    ],
    correctAnswer: 1,
    explanation: 'The business cycle consists of periods of economic expansion (growth) followed by contraction (recession).',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-16',
    question: 'Inflation can be measured using',
    options: [
      'Changes in the unemployment rate',
      'Changes in the Consumer Price Index',
      'Changes in the money supply',
      'Changes in interest rates'
    ],
    correctAnswer: 1,
    explanation: 'The Consumer Price Index (CPI) measures changes in the average prices of consumer goods and services.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-17',
    question: 'The natural rate of unemployment includes',
    options: [
      'Cyclical unemployment only',
      'Frictional and structural unemployment',
      'Only frictional unemployment',
      'All types of unemployment'
    ],
    correctAnswer: 1,
    explanation: 'The natural rate of unemployment includes frictional and structural unemployment but excludes cyclical unemployment.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-18',
    question: 'A recession is generally defined as',
    options: [
      'A period of declining prices',
      'Two consecutive quarters of declining real GDP',
      'A period of high unemployment',
      'A period of declining interest rates'
    ],
    correctAnswer: 1,
    explanation: 'A recession is typically defined as two consecutive quarters of declining real GDP.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-19',
    question: 'The Consumer Price Index (CPI) is used to',
    options: [
      'Measure changes in wholesale prices',
      'Measure changes in consumer prices',
      'Calculate nominal GDP',
      'Measure changes in producer prices'
    ],
    correctAnswer: 1,
    explanation: 'The CPI measures changes in the prices paid by urban consumers for a market basket of consumer goods and services.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'mock-20',
    question: 'Which of the following is NOT included in GDP?',
    options: [
      'Government spending on infrastructure',
      'Business investment in new equipment',
      'Household purchases of consumer goods',
      'Social Security payments to retirees'
    ],
    correctAnswer: 3,
    explanation: 'Transfer payments like Social Security benefits are not included in GDP because they do not represent payment for current production.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },

  // Unit 3: National Income and Price Determination (10 questions)
  {
    id: 'mock-21',
    question: 'Aggregate demand represents the',
    options: [
      'Total quantity of goods and services supplied at different price levels',
      'Total quantity of goods and services demanded at different price levels',
      'Equilibrium level of output in the economy',
      'Natural rate of unemployment'
    ],
    correctAnswer: 1,
    explanation: 'Aggregate demand shows the total quantity of goods and services that households, businesses, government, and foreigners want to buy at each price level.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-22',
    question: 'The aggregate demand curve slopes downward because of',
    options: [
      'The substitution effect',
      'The income effect',
      'The wealth effect, interest rate effect, and exchange rate effect',
      'The law of diminishing returns'
    ],
    correctAnswer: 2,
    explanation: 'The AD curve slopes downward due to the wealth effect, interest rate effect, and exchange rate effect.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-23',
    question: 'Short-run aggregate supply differs from long-run aggregate supply because',
    options: [
      'SRAS is horizontal while LRAS is vertical',
      'SRAS is vertical while LRAS is horizontal',
      'SRAS is upward sloping while LRAS is vertical',
      'SRAS is downward sloping while LRAS is upward sloping'
    ],
    correctAnswer: 2,
    explanation: 'SRAS is upward sloping due to sticky wages and prices, while LRAS is vertical at the full-employment level of output.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-24',
    question: 'An increase in aggregate demand would cause',
    options: [
      'Higher output and lower prices in the short run',
      'Higher output and higher prices in the short run',
      'Lower output and higher prices in the short run',
      'Lower output and lower prices in the short run'
    ],
    correctAnswer: 1,
    explanation: 'An increase in AD shifts the curve rightward, causing both higher output and higher prices in the short run.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-25',
    question: 'The spending multiplier effect suggests that',
    options: [
      'Government spending has no effect on GDP',
      'An initial increase in spending leads to a larger increase in GDP',
      'Taxes have a larger effect on GDP than spending',
      'Consumption is not affected by changes in income'
    ],
    correctAnswer: 1,
    explanation: 'The multiplier effect shows that an initial change in spending creates income that leads to further rounds of spending.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-26',
    question: 'Macroeconomic equilibrium occurs when',
    options: [
      'Aggregate demand equals aggregate supply',
      'Prices are stable',
      'Unemployment is zero',
      'The government budget is balanced'
    ],
    correctAnswer: 0,
    explanation: 'Macroeconomic equilibrium occurs where the aggregate demand curve intersects the aggregate supply curve.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-27',
    question: 'A recessionary gap exists when',
    options: [
      'Actual output exceeds potential output',
      'Actual output equals potential output',
      'Actual output is less than potential output',
      'Prices are rising rapidly'
    ],
    correctAnswer: 2,
    explanation: 'A recessionary gap occurs when actual output is below potential (full-employment) output.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-28',
    question: 'The marginal propensity to consume (MPC) represents',
    options: [
      'Total consumption divided by total income',
      'The change in consumption divided by the change in income',
      'Total saving divided by total income',
      'The change in saving divided by the change in income'
    ],
    correctAnswer: 1,
    explanation: 'MPC is the fraction of additional income that households spend on consumption.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-29',
    question: 'An adverse supply shock would',
    options: [
      'Shift aggregate demand to the right',
      'Shift aggregate supply to the right',
      'Shift aggregate supply to the left',
      'Have no effect on aggregate supply'
    ],
    correctAnswer: 2,
    explanation: 'An adverse supply shock, like a decrease in oil supply, shifts the SRAS curve to the left.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'mock-30',
    question: 'Stagflation is characterized by',
    options: [
      'High inflation and high unemployment',
      'Low inflation and high unemployment',
      'High inflation and low unemployment',
      'Low inflation and low unemployment'
    ],
    correctAnswer: 0,
    explanation: 'Stagflation occurs when the economy experiences both high inflation and high unemployment simultaneously.',
    unit: 'Unit 3: National Income and Price Determination'
  },

  // Unit 4: Financial Sector (10 questions)
  {
    id: 'mock-31',
    question: 'The Federal Reserve System was created to',
    options: [
      'Set tax rates for the federal government',
      'Provide a safe and stable banking system',
      'Regulate international trade policies',
      'Manage the federal budget deficit'
    ],
    correctAnswer: 1,
    explanation: 'The Federal Reserve was established to provide a safe, flexible, and stable monetary and financial system.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-32',
    question: 'Open market operations involve the Fed',
    options: [
      'Setting the federal funds rate directly',
      'Buying and selling government securities',
      'Regulating bank capital requirements',
      'Setting the discount rate'
    ],
    correctAnswer: 1,
    explanation: 'Open market operations are the Fed\'s primary tool for controlling the money supply through buying and selling government securities.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-33',
    question: 'The money multiplier equals',
    options: [
      '1 divided by the velocity of money',
      '1 divided by the reserve requirement',
      'The reserve requirement times the money supply',
      'The money supply divided by the reserve requirement'
    ],
    correctAnswer: 1,
    explanation: 'The money multiplier shows how much the money supply can increase from an initial deposit, equal to 1 divided by the reserve requirement.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-34',
    question: 'When the Fed lowers the discount rate, it',
    options: [
      'Increases the money supply',
      'Decreases the money supply',
      'Has no effect on the money supply',
      'Increases the reserve requirement'
    ],
    correctAnswer: 0,
    explanation: 'Lowering the discount rate encourages banks to borrow more reserves from the Fed, increasing the money supply.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-35',
    question: 'The demand for money curve slopes',
    options: [
      'Upward because higher incomes increase money demand',
      'Downward because higher interest rates reduce money demand',
      'Horizontally because the Fed sets the money supply',
      'Vertically because money demand is perfectly inelastic'
    ],
    correctAnswer: 1,
    explanation: 'The demand for money slopes downward because people hold less money when interest rates are high (opportunity cost of holding money).',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-36',
    question: 'Fractional reserve banking allows banks to',
    options: [
      'Keep 100% of deposits as reserves',
      'Lend out excess reserves to earn interest',
      'Only accept deposits from the government',
      'Set interest rates for all borrowers'
    ],
    correctAnswer: 1,
    explanation: 'Fractional reserve banking allows banks to keep only a fraction of deposits as reserves and lend out the rest.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-37',
    question: 'The federal funds rate is the interest rate',
    options: [
      'The Fed charges consumers on loans',
      'Banks charge each other for overnight loans',
      'The government pays on Treasury bonds',
      'Banks pay on savings deposits'
    ],
    correctAnswer: 1,
    explanation: 'The federal funds rate is the interest rate at which banks lend reserves to each other overnight.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-38',
    question: 'An increase in the money supply causes interest rates to',
    options: [
      'Increase because borrowing becomes more expensive',
      'Decrease because there is more money available for lending',
      'Remain unchanged because the Fed controls them directly',
      'Fluctuate randomly'
    ],
    correctAnswer: 1,
    explanation: 'An increase in the money supply increases the supply of loanable funds, putting downward pressure on interest rates.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-39',
    question: 'The three functions of money are',
    options: [
      'Medium of exchange, unit of account, and store of value',
      'Medium of exchange, investment vehicle, and collateral',
      'Unit of account, store of value, and commodity',
      'Store of value, investment vehicle, and currency'
    ],
    correctAnswer: 0,
    explanation: 'Money serves as a medium of exchange, unit of account, and store of value.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'mock-40',
    question: 'Quantitative easing involves the Fed',
    options: [
      'Raising interest rates to combat inflation',
      'Buying large quantities of long-term securities',
      'Selling government bonds to decrease the money supply',
      'Increasing the discount rate'
    ],
    correctAnswer: 1,
    explanation: 'Quantitative easing involves large-scale purchases of long-term securities to increase the money supply when short-term rates are near zero.',
    unit: 'Unit 4: Financial Sector'
  },

  // Unit 5: Stabilization Policies (10 questions)
  {
    id: 'mock-41',
    question: 'Fiscal policy involves changes in',
    options: [
      'The money supply and interest rates',
      'Government spending and taxation',
      'Bank reserve requirements',
      'Exchange rates'
    ],
    correctAnswer: 1,
    explanation: 'Fiscal policy refers to government decisions about taxation and spending to influence economic activity.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-42',
    question: 'Expansionary fiscal policy includes',
    options: [
      'Increasing taxes and decreasing government spending',
      'Decreasing taxes and increasing government spending',
      'Both increasing taxes and government spending',
      'Neither changing taxes nor government spending'
    ],
    correctAnswer: 1,
    explanation: 'Expansionary fiscal policy involves decreasing taxes and/or increasing government spending to stimulate economic activity.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-43',
    question: 'The crowding-out effect occurs when',
    options: [
      'Government borrowing reduces private investment',
      'Private investment increases government spending',
      'Taxes reduce consumer spending',
      'Government spending increases tax revenue'
    ],
    correctAnswer: 0,
    explanation: 'The crowding-out effect happens when government borrowing increases interest rates, reducing private investment spending.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-44',
    question: 'The Phillips curve illustrates the relationship between',
    options: [
      'Inflation and unemployment',
      'GDP and unemployment',
      'Interest rates and investment',
      'Money supply and GDP'
    ],
    correctAnswer: 0,
    explanation: 'The Phillips curve shows the short-run trade-off between inflation and unemployment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-45',
    question: 'Supply-side fiscal policy focuses on',
    options: [
      'Increasing government purchases',
      'Increasing aggregate supply through tax cuts',
      'Decreasing interest rates',
      'Increasing the money supply'
    ],
    correctAnswer: 1,
    explanation: 'Supply-side policies aim to increase aggregate supply through measures like tax cuts that incentivize production.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-46',
    question: 'A government budget deficit occurs when',
    options: [
      'Government spending equals tax revenue',
      'Government spending exceeds tax revenue',
      'Tax revenue exceeds government spending',
      'The economy is in recession'
    ],
    correctAnswer: 1,
    explanation: 'A budget deficit occurs when government expenditures exceed tax revenues in a given period.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-47',
    question: 'The government spending multiplier is',
    options: [
      'Smaller than the tax multiplier',
      'Larger than the tax multiplier',
      'Equal to the tax multiplier',
      'Always equal to 1'
    ],
    correctAnswer: 1,
    explanation: 'The spending multiplier is larger than the tax multiplier because spending directly increases demand, while tax cuts have an indirect effect.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-48',
    question: 'Automatic stabilizers include',
    options: [
      'Congressional budget decisions',
      'Changes in the money supply',
      'Progressive income taxes and unemployment benefits',
      'Changes in interest rates'
    ],
    correctAnswer: 2,
    explanation: 'Automatic stabilizers like progressive taxes and unemployment benefits automatically adjust with economic conditions.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-49',
    question: 'Monetary policy is generally',
    options: [
      'More effective than fiscal policy in the short run',
      'Less effective than fiscal policy in the short run',
      'Equally effective as fiscal policy',
      'Not effective in influencing the economy'
    ],
    correctAnswer: 0,
    explanation: 'Monetary policy is often more effective than fiscal policy in the short run due to shorter implementation lags.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'mock-50',
    question: 'The long-run Phillips curve is',
    options: [
      'Downward sloping',
      'Upward sloping',
      'Vertical at the natural rate of unemployment',
      'Horizontal'
    ],
    correctAnswer: 2,
    explanation: 'The long-run Phillips curve is vertical at the natural rate of unemployment, showing no long-run trade-off between inflation and unemployment.',
    unit: 'Unit 5: Stabilization Policies'
  },

  // Unit 6: Open Economy - International Trade and Finance (10 questions)
  {
    id: 'mock-51',
    question: 'A trade deficit occurs when a country',
    options: [
      'Exports more than it imports',
      'Imports more than it exports',
      'Has balanced trade',
      'Does not engage in international trade'
    ],
    correctAnswer: 1,
    explanation: 'A trade deficit occurs when a country\'s imports exceed its exports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-52',
    question: 'Currency appreciation makes domestic goods',
    options: [
      'Cheaper for foreign buyers',
      'More expensive for foreign buyers',
      'The same price for foreign buyers',
      'Unavailable to foreign buyers'
    ],
    correctAnswer: 1,
    explanation: 'Currency appreciation increases the price of domestic goods for foreigners, making them more expensive.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-53',
    question: 'The current account balance includes',
    options: [
      'Only merchandise trade',
      'Trade in goods, services, and investment income',
      'Only capital flows',
      'Only changes in official reserves'
    ],
    correctAnswer: 1,
    explanation: 'The current account includes trade in goods and services, investment income, and transfer payments.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-54',
    question: 'A tariff on imported goods typically',
    options: [
      'Increases consumer prices and domestic production',
      'Decreases consumer prices and domestic production',
      'Has no effect on domestic markets',
      'Only affects government revenue'
    ],
    correctAnswer: 0,
    explanation: 'Tariffs increase the price of imported goods, raising consumer prices and protecting domestic producers.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-55',
    question: 'Purchasing power parity theory suggests that',
    options: [
      'Exchange rates are determined by government policy',
      'Identical goods should cost the same in different countries',
      'Countries should avoid international trade',
      'Exchange rates should be fixed'
    ],
    correctAnswer: 1,
    explanation: 'Purchasing power parity suggests that exchange rates should adjust so that identical goods cost the same in different countries.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-56',
    question: 'Net exports equal',
    options: [
      'Exports plus imports',
      'Exports minus imports',
      'Imports minus exports',
      'Exports divided by imports'
    ],
    correctAnswer: 1,
    explanation: 'Net exports are calculated as exports minus imports (X - M).',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-57',
    question: 'A depreciation of the domestic currency',
    options: [
      'Makes exports more expensive and imports cheaper',
      'Makes exports cheaper and imports more expensive',
      'Has no effect on exports or imports',
      'Only affects government trade policy'
    ],
    correctAnswer: 1,
    explanation: 'Currency depreciation makes domestic goods cheaper for foreigners (increasing exports) and foreign goods more expensive for domestic consumers (decreasing imports).',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-58',
    question: 'The capital account records',
    options: [
      'Trade in goods and services',
      'Foreign investment and loans',
      'Changes in official reserves',
      'Government transfer payments'
    ],
    correctAnswer: 1,
    explanation: 'The capital account records international purchases and sales of assets, including foreign direct investment and portfolio investment.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-59',
    question: 'Absolute advantage refers to the ability to',
    options: [
      'Produce at the lowest opportunity cost',
      'Produce more output with given resources',
      'Export more than other countries',
      'Set trade policy'
    ],
    correctAnswer: 1,
    explanation: 'Absolute advantage is the ability of a country to produce more of a good with the same amount of resources than another country.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'mock-60',
    question: 'An increase in foreign income would',
    options: [
      'Decrease demand for domestic exports',
      'Increase demand for domestic exports',
      'Have no effect on international trade',
      'Only affect domestic consumption'
    ],
    correctAnswer: 1,
    explanation: 'Higher foreign income increases demand for imports from other countries, including domestic exports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  }
];