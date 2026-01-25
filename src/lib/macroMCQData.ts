// AP Macroeconomics MCQ Questions Database

export const macroMCQQuestions = [
  // Unit 1: Basic Economic Concepts
  {
    id: 'macro-1-1',
    question: 'Which of the following best describes the concept of opportunity cost?',
    options: [
      'The monetary cost of an economic decision',
      'The value of the next best alternative foregone when making a choice',
      'The total cost of production including fixed and variable costs',
      'The marginal cost of producing one additional unit'
    ],
    correctAnswer: 1,
    explanation: 'Opportunity cost is the value of the next best alternative that must be given up when making a choice. It represents what you sacrifice when you make a decision.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-2',
    question: 'A production possibilities curve that is bowed outward (concave) represents',
    options: [
      'Constant opportunity costs',
      'Increasing opportunity costs',
      'Decreasing opportunity costs',
      'Zero opportunity costs'
    ],
    correctAnswer: 1,
    explanation: 'A bowed-out PPC indicates increasing opportunity costs. As you produce more of one good, you must give up increasingly larger amounts of the other good because resources are not perfectly adaptable.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-3',
    question: 'Which of the following would cause a rightward shift in the production possibilities curve?',
    options: [
      'A decrease in unemployment',
      'An increase in consumer demand',
      'Technological improvements',
      'A decrease in the money supply'
    ],
    correctAnswer: 2,
    explanation: 'Technological improvements increase productive capacity, shifting the PPC outward. This represents economic growth and an increase in potential output.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  
  // Unit 2: Economic Indicators
  {
    id: 'macro-2-1',
    question: 'Which of the following is included in the calculation of GDP?',
    options: [
      'The sale of a used car',
      'Transfer payments from the government',
      'The purchase of a new home',
      'Stock market transactions'
    ],
    correctAnswer: 2,
    explanation: 'GDP includes only final goods and services produced in the current period. New home construction is included, but used goods, transfer payments, and financial transactions are not.',
    unit: 'Unit 2: Economic Indicators'
  },
  {
    id: 'macro-2-2',
    question: 'If nominal GDP is $10 trillion and the GDP deflator is 125, real GDP is',
    options: [
      '$8 trillion',
      '$10 trillion',
      '$12.5 trillion',
      '$125 trillion'
    ],
    correctAnswer: 0,
    explanation: 'Real GDP = (Nominal GDP / GDP Deflator) × 100 = ($10 trillion / 125) × 100 = $8 trillion. Real GDP adjusts nominal GDP for inflation.',
    unit: 'Unit 2: Economic Indicators'
  },
  {
    id: 'macro-2-3',
    question: 'The unemployment rate measures the percentage of',
    options: [
      'The labor force that is not working',
      'The labor force that is actively seeking employment',
      'The total population that is not working',
      'Workers who have been laid off'
    ],
    correctAnswer: 1,
    explanation: 'The unemployment rate is the percentage of the labor force that is actively looking for work but unable to find employment. It does not include discouraged workers or those not in the labor force.',
    unit: 'Unit 2: Economic Indicators'
  },
  {
    id: 'macro-2-4',
    question: 'Which type of unemployment is associated with the business cycle?',
    options: [
      'Frictional unemployment',
      'Structural unemployment',
      'Cyclical unemployment',
      'Seasonal unemployment'
    ],
    correctAnswer: 2,
    explanation: 'Cyclical unemployment rises during economic downturns and falls during expansions. It is directly related to the business cycle and economic fluctuations.',
    unit: 'Unit 2: Economic Indicators'
  },

  // Unit 3: National Income and Price Determination
  {
    id: 'macro-3-1',
    question: 'According to the Keynesian model, an increase in autonomous consumption will',
    options: [
      'Shift the aggregate demand curve to the left',
      'Shift the aggregate demand curve to the right',
      'Shift the aggregate supply curve to the left',
      'Have no effect on aggregate demand'
    ],
    correctAnswer: 1,
    explanation: 'An increase in autonomous consumption increases aggregate demand at every price level, shifting the AD curve to the right. This leads to higher output and prices in the short run.',
    unit: 'Unit 3: National Income'
  },
  {
    id: 'macro-3-2',
    question: 'The multiplier effect indicates that',
    options: [
      'A change in spending leads to a smaller change in income',
      'A change in spending leads to an equal change in income',
      'A change in spending leads to a larger change in income',
      'Government spending has no effect on income'
    ],
    correctAnswer: 2,
    explanation: 'The multiplier effect shows that an initial change in spending (like investment or government spending) leads to a larger change in total income through rounds of spending.',
    unit: 'Unit 3: National Income'
  },
  {
    id: 'macro-3-3',
    question: 'If the marginal propensity to consume (MPC) is 0.8, the spending multiplier is',
    options: [
      '2',
      '4',
      '5',
      '8'
    ],
    correctAnswer: 2,
    explanation: 'The spending multiplier = 1/(1-MPC) = 1/(1-0.8) = 1/0.2 = 5. This means that a $1 increase in spending will lead to a $5 increase in total income.',
    unit: 'Unit 3: National Income'
  },

  // Unit 4: Financial Sector
  {
    id: 'macro-4-1',
    question: 'Which of the following is a function of the Federal Reserve?',
    options: [
      'Insuring bank deposits',
      'Conducting monetary policy',
      'Collecting federal taxes',
      'Approving the federal budget'
    ],
    correctAnswer: 1,
    explanation: 'The Federal Reserve conducts monetary policy by controlling the money supply and interest rates. The FDIC insures deposits, the IRS collects taxes, and Congress approves the budget.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-2',
    question: 'If the reserve requirement is 20% and a bank receives a $1,000 deposit, the maximum amount the bank can lend is',
    options: [
      '$200',
      '$800',
      '$1,000',
      '$5,000'
    ],
    correctAnswer: 1,
    explanation: 'With a 20% reserve requirement, the bank must keep $200 (20% of $1,000) in reserves and can lend out $800 (80% of $1,000).',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-3',
    question: 'Open market operations involve the Federal Reserve',
    options: [
      'Changing the discount rate',
      'Buying or selling government securities',
      'Changing the reserve requirement',
      'Lending directly to consumers'
    ],
    correctAnswer: 1,
    explanation: 'Open market operations are when the Fed buys or sells government securities to influence the money supply. Buying securities increases the money supply; selling decreases it.',
    unit: 'Unit 4: Financial Sector'
  },

  // Unit 5: Stabilization Policies
  {
    id: 'macro-5-1',
    question: 'Expansionary fiscal policy includes',
    options: [
      'Increasing taxes and decreasing government spending',
      'Decreasing taxes and increasing government spending',
      'Increasing the money supply',
      'Decreasing the money supply'
    ],
    correctAnswer: 1,
    explanation: 'Expansionary fiscal policy aims to increase aggregate demand through lower taxes and/or higher government spending. This stimulates the economy during recessions.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-2',
    question: 'Which of the following is an example of automatic stabilizer?',
    options: [
      'Discretionary government spending',
      'Open market operations',
      'Unemployment insurance',
      'Changing the discount rate'
    ],
    correctAnswer: 2,
    explanation: 'Automatic stabilizers are programs that automatically expand or contract with the economy. Unemployment insurance increases during recessions, providing automatic stimulus.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-3',
    question: 'The crowding-out effect suggests that expansionary fiscal policy may',
    options: [
      'Increase interest rates and reduce private investment',
      'Decrease interest rates and increase private investment',
      'Have no effect on interest rates',
      'Automatically reduce government debt'
    ],
    correctAnswer: 0,
    explanation: 'Crowding out occurs when government borrowing to finance deficits increases interest rates, which reduces private investment spending.',
    unit: 'Unit 5: Stabilization Policies'
  },

  // Unit 6: Open Economy
  {
    id: 'macro-6-1',
    question: 'If the US dollar appreciates relative to the euro, which of the following is likely to occur?',
    options: [
      'US exports to Europe will increase',
      'US imports from Europe will increase',
      'The US trade deficit will decrease',
      'European goods will become more expensive for Americans'
    ],
    correctAnswer: 1,
    explanation: 'A stronger dollar makes foreign goods cheaper for Americans, increasing imports. It also makes US goods more expensive for foreigners, decreasing exports.',
    unit: 'Unit 6: Open Economy'
  },
  {
    id: 'macro-6-2',
    question: 'According to the theory of comparative advantage, countries should',
    options: [
      'Produce all goods domestically',
      'Specialize in producing goods with the lowest opportunity cost',
      'Only trade with neighboring countries',
      'Avoid international trade'
    ],
    correctAnswer: 1,
    explanation: 'Comparative advantage suggests countries should specialize in producing goods where they have the lowest opportunity cost and trade with others, maximizing total output.',
    unit: 'Unit 6: Open Economy'
  },
  {
    id: 'macro-6-3',
    question: 'A tariff on imported goods will most likely',
    options: [
      'Increase domestic production and decrease domestic consumption',
      'Decrease domestic production and increase domestic consumption',
      'Have no effect on domestic markets',
      'Decrease both production and consumption'
    ],
    correctAnswer: 0,
    explanation: 'Tariffs raise the price of imports, making domestic goods more competitive. This increases domestic production but decreases overall consumption due to higher prices.',
    unit: 'Unit 6: Open Economy'
  },

  // Unit 1: Additional questions
  {
    id: 'macro-1-4',
    question: 'Which of the following is an example of a positive economic statement?',
    options: [
      'The government should provide free healthcare',
      'The unemployment rate is currently 4.5%',
      'Prices should be lower',
      'Taxes are too high'
    ],
    correctAnswer: 1,
    explanation: 'Positive economic statements are testable claims about how the economy works, while normative statements involve value judgments.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-5',
    question: 'The law of increasing opportunity costs explains why',
    options: [
      'Production possibilities curves are straight lines',
      'Production possibilities curves are bowed outward',
      'Resources are always fully employed',
      'Technology never improves'
    ],
    correctAnswer: 1,
    explanation: 'The law of increasing opportunity costs states that as more of a good is produced, the opportunity cost of producing additional units rises, resulting in a bowed-out PPC.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-6',
    question: 'Entrepreneurship as a factor of production refers to',
    options: [
      'The physical capital used in production',
      'The human effort used in production',
      'The risk-taking and innovation in organizing production',
      'The natural resources used in production'
    ],
    correctAnswer: 2,
    explanation: 'Entrepreneurship involves the risk-taking, innovation, and organization required to bring the other factors of production together.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-7',
    question: 'A normative economic statement',
    options: [
      'Describes how the economy works',
      'Can be tested with data',
      'Expresses a value judgment',
      'Is always true'
    ],
    correctAnswer: 2,
    explanation: 'Normative statements express value judgments about what ought to be, rather than describing objective facts about how the economy works.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-8',
    question: 'Which of the following would be considered an investment in economics?',
    options: [
      'Purchasing 100 shares of stock',
      'Buying a new car',
      'Purchasing a house',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'In economics, investment refers to spending on capital goods that will be used to produce other goods and services in the future.',
    unit: 'Unit 1: Basic Economic Concepts'
  },

  // Unit 2: Additional questions
  {
    id: 'macro-2-5',
    question: 'Which of the following is NOT included in the expenditure approach to GDP?',
    options: [
      'Consumer spending on services',
      'Government spending on infrastructure',
      'Business investment in equipment',
      'Transfer payments from the government'
    ],
    correctAnswer: 3,
    explanation: 'Transfer payments (like Social Security benefits) are not included in GDP because they do not represent payment for current production of goods and services.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-6',
    question: 'Nominal GDP differs from real GDP because nominal GDP',
    options: [
      'Uses base year prices',
      'Uses current year prices',
      'Excludes government spending',
      'Only measures goods'
    ],
    correctAnswer: 1,
    explanation: 'Nominal GDP uses current prices, while real GDP uses constant base year prices to measure changes in physical output.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-7',
    question: 'The business cycle phase characterized by declining GDP is called',
    options: [
      'Expansion',
      'Peak',
      'Contraction',
      'Trough'
    ],
    correctAnswer: 2,
    explanation: 'The contraction phase of the business cycle is characterized by declining GDP, rising unemployment, and falling prices.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-8',
    question: 'The GDP deflator is used to measure',
    options: [
      'Changes in the price level',
      'Changes in real output',
      'Changes in employment',
      'Changes in interest rates'
    ],
    correctAnswer: 0,
    explanation: 'The GDP deflator measures the average level of prices of all goods and services included in GDP.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },

  // Unit 3: Additional questions
  {
    id: 'macro-3-4',
    question: 'The aggregate supply curve in the long run is',
    options: [
      'Upward sloping',
      'Downward sloping',
      'Vertical',
      'Horizontal'
    ],
    correctAnswer: 2,
    explanation: 'The long-run aggregate supply curve is vertical at the full-employment level of output, as prices are flexible and all resources are fully employed.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-5',
    question: 'An increase in the price level will cause',
    options: [
      'An increase in aggregate demand',
      'A decrease in aggregate demand',
      'A movement along the aggregate demand curve',
      'A shift of the aggregate supply curve'
    ],
    correctAnswer: 2,
    explanation: 'An increase in the price level causes a movement along the aggregate demand curve due to the wealth effect, interest rate effect, and exchange rate effect.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-6',
    question: 'The multiplier effect is stronger when the MPC is',
    options: [
      'Closer to 0',
      'Closer to 1',
      'Exactly 0.5',
      'Greater than 1'
    ],
    correctAnswer: 1,
    explanation: 'The multiplier effect is stronger when the marginal propensity to consume (MPC) is higher, as more of each dollar of additional income is spent.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-7',
    question: 'A decrease in business taxes would',
    options: [
      'Shift aggregate demand left',
      'Shift aggregate demand right',
      'Shift aggregate supply left',
      'Shift aggregate supply right'
    ],
    correctAnswer: 3,
    explanation: 'A decrease in business taxes increases business profitability and investment, shifting the aggregate supply curve to the right.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-8',
    question: 'The equilibrium level of GDP is where',
    options: [
      'Aggregate demand equals aggregate supply',
      'Prices are stable',
      'Unemployment is zero',
      'The government budget is balanced'
    ],
    correctAnswer: 0,
    explanation: 'The equilibrium level of GDP occurs where the aggregate demand curve intersects the aggregate supply curve.',
    unit: 'Unit 3: National Income and Price Determination'
  },

  // Unit 4: Additional questions
  {
    id: 'macro-4-4',
    question: 'The Federal Open Market Committee (FOMC)',
    options: [
      'Sets tax policy',
      'Conducts open market operations',
      'Regulates banks',
      'Manages the national debt'
    ],
    correctAnswer: 1,
    explanation: 'The FOMC is responsible for setting monetary policy, including decisions about open market operations.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-5',
    question: 'If the Federal Reserve decreases the reserve requirement, banks will have',
    options: [
      'More excess reserves to lend',
      'Fewer excess reserves to lend',
      'Higher interest rates',
      'Lower interest rates'
    ],
    correctAnswer: 0,
    explanation: 'A decrease in the reserve requirement means banks need to hold fewer reserves, increasing their excess reserves available for lending.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-6',
    question: 'The primary tool the Fed uses to control the money supply is',
    options: [
      'Setting tax rates',
      'Open market operations',
      'Setting wage levels',
      'Regulating international trade'
    ],
    correctAnswer: 1,
    explanation: 'Open market operations (buying and selling government securities) is the primary tool the Fed uses to control the money supply.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-7',
    question: 'An increase in the money supply will',
    options: [
      'Increase interest rates',
      'Decrease interest rates',
      'Have no effect on interest rates',
      'Eliminate all unemployment'
    ],
    correctAnswer: 1,
    explanation: 'An increase in the money supply increases the supply of loanable funds, putting downward pressure on interest rates.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-8',
    question: 'The velocity of money refers to',
    options: [
      'How fast money circulates through the economy',
      'How much money is in circulation',
      'How fast interest rates change',
      'How fast prices change'
    ],
    correctAnswer: 0,
    explanation: 'The velocity of money measures how frequently each dollar is spent on final goods and services during a year.',
    unit: 'Unit 4: Financial Sector'
  },

  // Unit 5: Additional questions
  {
    id: 'macro-5-4',
    question: 'Which of the following is an example of automatic stabilization?',
    options: [
      'Congress passing a stimulus bill',
      'The Fed changing interest rates',
      'Progressive income taxes',
      'The President signing a spending bill'
    ],
    correctAnswer: 2,
    explanation: 'Automatic stabilizers like progressive taxes and unemployment benefits automatically adjust to economic conditions without new legislation.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-5',
    question: 'The tax multiplier is',
    options: [
      'Larger than the spending multiplier',
      'Smaller than the spending multiplier',
      'Equal to the spending multiplier',
      'Always equal to 1'
    ],
    correctAnswer: 1,
    explanation: 'The tax multiplier is smaller than the spending multiplier because taxes reduce disposable income, which has an indirect effect on spending.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-6',
    question: 'Supply-side fiscal policy focuses on',
    options: [
      'Increasing government spending',
      'Increasing aggregate supply',
      'Decreasing interest rates',
      'Increasing the money supply'
    ],
    correctAnswer: 1,
    explanation: 'Supply-side policies aim to increase aggregate supply through measures like tax cuts that incentivize production and investment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-7',
    question: 'The short-run Phillips curve shows',
    options: [
      'No relationship between inflation and unemployment',
      'A positive relationship between inflation and unemployment',
      'A negative relationship between inflation and unemployment',
      'A vertical line at the natural rate'
    ],
    correctAnswer: 2,
    explanation: 'The short-run Phillips curve shows an inverse relationship between inflation and unemployment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-8',
    question: 'Fiscal policy lags are generally',
    options: [
      'Shorter than monetary policy lags',
      'Longer than monetary policy lags',
      'The same as monetary policy lags',
      'Non-existent'
    ],
    correctAnswer: 1,
    explanation: 'Fiscal policy has longer lags than monetary policy because it requires legislative action and implementation.',
    unit: 'Unit 5: Stabilization Policies'
  },

  // Unit 6: Additional questions
  {
    id: 'macro-6-4',
    question: 'A quota on imported goods',
    options: [
      'Increases the price of domestic goods',
      'Decreases the quantity of imports',
      'Increases government revenue',
      'Has no effect on domestic producers'
    ],
    correctAnswer: 1,
    explanation: 'A quota limits the quantity of imports, which reduces the supply of imported goods and increases domestic prices.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-5',
    question: 'Currency depreciation makes domestic goods',
    options: [
      'More expensive for foreigners',
      'Cheaper for foreigners',
      'The same price for foreigners',
      'Unavailable to foreigners'
    ],
    correctAnswer: 1,
    explanation: 'Currency depreciation makes domestic goods cheaper for foreigners, increasing exports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-6',
    question: 'The current account deficit is financed by',
    options: [
      'Capital account surplus',
      'Government spending',
      'Domestic investment',
      'Consumer spending'
    ],
    correctAnswer: 0,
    explanation: 'A current account deficit must be financed by a capital account surplus (net capital inflows).',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-7',
    question: 'According to the theory of comparative advantage, countries should',
    options: [
      'Produce all goods they can produce efficiently',
      'Specialize in goods they can produce at the lowest opportunity cost',
      'Avoid international trade',
      'Impose high tariffs on all imports'
    ],
    correctAnswer: 1,
    explanation: 'Countries should specialize in producing goods where they have a comparative advantage (lowest opportunity cost) and trade for other goods.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-8',
    question: 'An increase in foreign income would',
    options: [
      'Decrease U.S. exports',
      'Increase U.S. exports',
      'Have no effect on U.S. trade',
      'Decrease U.S. imports'
    ],
    correctAnswer: 1,
    explanation: 'Higher foreign income increases demand for U.S. exports, shifting the aggregate demand curve to the right.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },

  // Additional Unit 1 Questions (to reach 20 total)
  {
    id: 'macro-1-9',
    question: 'The law of increasing opportunity costs explains why',
    options: [
      'Production possibilities curves are straight lines',
      'Production possibilities curves are bowed outward',
      'Resources are always perfectly substitutable',
      'All resources have the same productivity'
    ],
    correctAnswer: 1,
    explanation: 'The law of increasing opportunity costs means that as more of a good is produced, the opportunity cost of producing additional units rises, resulting in a bowed-out PPC.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-10',
    question: 'Which of the following is NOT a factor of production?',
    options: [
      'Land',
      'Labor',
      'Capital',
      'Money'
    ],
    correctAnswer: 3,
    explanation: 'Money is not a factor of production. The four factors of production are land, labor, capital, and entrepreneurship.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-11',
    question: 'A point inside the production possibilities curve represents',
    options: [
      'Economic growth',
      'Inefficient resource allocation',
      'Technological progress',
      'Full employment of resources'
    ],
    correctAnswer: 1,
    explanation: 'A point inside the PPC represents inefficient use of resources or unemployment, where the economy is not producing at its maximum potential.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-12',
    question: 'The concept of "guns or butter" illustrates',
    options: [
      'The law of demand',
      'The law of supply',
      'The production possibilities curve',
      'Comparative advantage'
    ],
    correctAnswer: 2,
    explanation: 'The "guns or butter" tradeoff demonstrates the concept of the production possibilities curve, showing the tradeoff between producing military goods and consumer goods.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-13',
    question: 'Which of the following would cause the production possibilities curve to shift inward?',
    options: [
      'Technological improvement',
      'Natural disaster destroying resources',
      'Increase in the labor force',
      'Capital investment'
    ],
    correctAnswer: 1,
    explanation: 'A natural disaster that destroys resources would decrease the economy\'s productive capacity, shifting the PPC inward.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-14',
    question: 'Entrepreneurship as a factor of production involves',
    options: [
      'Physical capital like machinery',
      'Risk-taking and innovation',
      'Natural resources',
      'Wage labor'
    ],
    correctAnswer: 1,
    explanation: 'Entrepreneurship involves risk-taking, innovation, and organizing the other factors of production to create goods and services.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-15',
    question: 'The slope of the production possibilities curve measures',
    options: [
      'The rate of economic growth',
      'The opportunity cost of production',
      'The level of technology',
      'The amount of resources available'
    ],
    correctAnswer: 1,
    explanation: 'The slope of the PPC represents the opportunity cost - how much of one good must be given up to produce more of another good.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-16',
    question: 'Which scenario best illustrates scarcity?',
    options: [
      'A store has unlimited bread available',
      'A family has enough money for either a vacation or a new car',
      'A factory produces goods without any costs',
      'Consumers can buy everything they want'
    ],
    correctAnswer: 1,
    explanation: 'Scarcity exists when there are limited resources relative to unlimited wants. The family must choose between the vacation and the car due to limited income.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-17',
    question: 'Economic resources are considered scarce because',
    options: [
      'They are not useful',
      'They have no value',
      'They are limited relative to wants',
      'They are evenly distributed'
    ],
    correctAnswer: 2,
    explanation: 'Economic resources are scarce because they are limited in supply relative to unlimited human wants and needs.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-18',
    question: 'The difference between positive and normative economics is that',
    options: [
      'Positive economics deals with facts, normative economics deals with opinions',
      'Positive economics is scientific, normative economics is not',
      'Positive economics makes predictions, normative economics makes judgments',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'Positive economics deals with "what is" (facts and analysis), while normative economics deals with "what ought to be" (value judgments and opinions).',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-19',
    question: 'A market economy is characterized by',
    options: [
      'Government ownership of all resources',
      'Central planning of production',
      'Private ownership and market allocation',
      'Equal distribution of income'
    ],
    correctAnswer: 2,
    explanation: 'A market economy is characterized by private ownership of resources and market forces (supply and demand) determining what, how, and for whom goods are produced.',
    unit: 'Unit 1: Basic Economic Concepts'
  },
  {
    id: 'macro-1-20',
    question: 'The "invisible hand" concept suggests that',
    options: [
      'Government should control all markets',
      'Self-interest leads to socially optimal outcomes',
      'Markets always fail without regulation',
      'Prices should be set by the government'
    ],
    correctAnswer: 1,
    explanation: 'Adam Smith\'s "invisible hand" suggests that individuals pursuing their own self-interest in a market economy will be led to promote the general welfare.',
    unit: 'Unit 1: Basic Economic Concepts'
  },

  // Additional Unit 2 Questions (to reach 20 total)
  {
    id: 'macro-2-9',
    question: 'The business cycle phase characterized by declining GDP and rising unemployment is called',
    options: [
      'Expansion',
      'Peak',
      'Contraction',
      'Trough'
    ],
    correctAnswer: 2,
    explanation: 'A contraction (recession) is characterized by declining GDP, rising unemployment, and reduced economic activity.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-10',
    question: 'Nominal GDP differs from real GDP because nominal GDP',
    options: [
      'Excludes government spending',
      'Is adjusted for inflation',
      'Uses current prices',
      'Measures only final goods'
    ],
    correctAnswer: 2,
    explanation: 'Nominal GDP uses current market prices, while real GDP uses constant prices from a base year to eliminate the effects of inflation.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-11',
    question: 'The Consumer Price Index (CPI) measures',
    options: [
      'Changes in wholesale prices',
      'Changes in stock market prices',
      'Changes in consumer prices',
      'Changes in producer prices'
    ],
    correctAnswer: 2,
    explanation: 'The CPI measures changes in the prices paid by urban consumers for a market basket of consumer goods and services.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-12',
    question: 'Frictional unemployment occurs because',
    options: [
      'Workers are fired during recessions',
      'Workers are between jobs or entering the workforce',
      'Workers lack necessary skills',
      'The economy is below full employment'
    ],
    correctAnswer: 1,
    explanation: 'Frictional unemployment is temporary unemployment that occurs when workers are between jobs or are entering the workforce for the first time.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-13',
    question: 'Structural unemployment is caused by',
    options: [
      'Recessions and economic downturns',
      'Workers moving between jobs',
      'Mismatch between worker skills and job requirements',
      'Seasonal changes in employment'
    ],
    correctAnswer: 2,
    explanation: 'Structural unemployment occurs when there is a mismatch between the skills workers have and the skills needed for available jobs.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-14',
    question: 'The natural rate of unemployment includes',
    options: [
      'Only cyclical unemployment',
      'Frictional and structural unemployment',
      'All types of unemployment',
      'Only frictional unemployment'
    ],
    correctAnswer: 1,
    explanation: 'The natural rate of unemployment includes frictional unemployment (job search) and structural unemployment (skill mismatch) but excludes cyclical unemployment.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-15',
    question: 'Inflation is defined as',
    options: [
      'A decrease in the general price level',
      'An increase in the general price level',
      'A decrease in the money supply',
      'An increase in unemployment'
    ],
    correctAnswer: 1,
    explanation: 'Inflation is a sustained increase in the general price level of goods and services in an economy over time.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-16',
    question: 'Deflation is characterized by',
    options: [
      'Rising prices and falling unemployment',
      'Falling prices and rising unemployment',
      'Rising prices and rising unemployment',
      'Falling prices and falling unemployment'
    ],
    correctAnswer: 1,
    explanation: 'Deflation is a sustained decrease in the general price level, often accompanied by economic contraction and rising unemployment.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-17',
    question: 'The GDP deflator differs from the CPI in that the GDP deflator',
    options: [
      'Measures only consumer prices',
      'Includes prices of all goods and services produced domestically',
      'Excludes imported goods',
      'Is calculated monthly'
    ],
    correctAnswer: 1,
    explanation: 'The GDP deflator measures the prices of all goods and services included in GDP, while the CPI measures prices of a fixed basket of consumer goods.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-18',
    question: 'Which of the following is NOT included in GDP?',
    options: [
      'Government purchases of military equipment',
      'Business investment in new factories',
      'Household purchases of food',
      'Sale of used goods between individuals'
    ],
    correctAnswer: 3,
    explanation: 'GDP includes only final goods and services. The sale of used goods between individuals is not counted to avoid double-counting.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-19',
    question: 'The expenditure approach to calculating GDP sums',
    options: [
      'Wages, rents, interest, and profits',
      'Consumption, investment, government spending, and net exports',
      'Value added at each stage of production',
      'Income earned by factors of production'
    ],
    correctAnswer: 1,
    explanation: 'The expenditure approach calculates GDP as C + I + G + (X - M), where C is consumption, I is investment, G is government spending, and (X - M) is net exports.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },
  {
    id: 'macro-2-20',
    question: 'A leading economic indicator might include',
    options: [
      'Stock market prices',
      'Unemployment claims',
      'Industrial production',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'Leading indicators like stock prices, unemployment claims, and industrial production tend to change before the economy as a whole changes.',
    unit: 'Unit 2: Economic Indicators and Business Cycle'
  },

  // Additional Unit 3 Questions (to reach 20 total)
  {
    id: 'macro-3-9',
    question: 'The aggregate demand curve slopes downward because',
    options: [
      'Higher prices increase demand',
      'Lower prices decrease demand',
      'The wealth effect, interest rate effect, and exchange rate effect',
      'Aggregate supply shifts'
    ],
    correctAnswer: 2,
    explanation: 'The AD curve slopes downward due to the wealth effect (higher prices reduce purchasing power), interest rate effect (higher prices increase interest rates), and exchange rate effect.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-10',
    question: 'Short-run aggregate supply differs from long-run aggregate supply in that',
    options: [
      'SRAS is perfectly elastic',
      'SRAS is perfectly inelastic',
      'SRAS is upward sloping',
      'LRAS is upward sloping'
    ],
    correctAnswer: 2,
    explanation: 'In the short run, aggregate supply is upward sloping due to sticky wages and prices, while in the long run it is vertical at the full-employment level.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-11',
    question: 'A demand-pull inflation occurs when',
    options: [
      'Aggregate demand increases faster than aggregate supply',
      'Aggregate supply decreases',
      'The government increases taxes',
      'Interest rates rise'
    ],
    correctAnswer: 0,
    explanation: 'Demand-pull inflation occurs when aggregate demand grows faster than aggregate supply can keep up, putting upward pressure on prices.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-12',
    question: 'Cost-push inflation is caused by',
    options: [
      'Excessive aggregate demand',
      'Increases in production costs',
      'Expansionary monetary policy',
      'Decreases in interest rates'
    ],
    correctAnswer: 1,
    explanation: 'Cost-push inflation occurs when production costs (like wages or raw materials) increase, shifting the aggregate supply curve leftward.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-13',
    question: 'The multiplier effect refers to',
    options: [
      'How changes in spending lead to larger changes in GDP',
      'How taxes affect government revenue',
      'How interest rates affect investment',
      'How prices affect demand'
    ],
    correctAnswer: 0,
    explanation: 'The multiplier effect shows that an initial change in spending (like government spending or investment) leads to a larger change in GDP through the spending chain.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-14',
    question: 'The marginal propensity to consume (MPC) is',
    options: [
      'Total consumption divided by total income',
      'The change in consumption divided by the change in income',
      'Total saving divided by total income',
      'The change in saving divided by the change in income'
    ],
    correctAnswer: 1,
    explanation: 'MPC measures the fraction of additional income that households spend on consumption rather than save.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-15',
    question: 'A recessionary gap occurs when',
    options: [
      'Actual GDP exceeds potential GDP',
      'Actual GDP equals potential GDP',
      'Actual GDP is less than potential GDP',
      'Prices are rising rapidly'
    ],
    correctAnswer: 2,
    explanation: 'A recessionary gap exists when actual GDP is below potential (full-employment) GDP, indicating underutilized resources.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-16',
    question: 'An inflationary gap occurs when',
    options: [
      'Actual GDP is below potential GDP',
      'Actual GDP equals potential GDP',
      'Actual GDP exceeds potential GDP',
      'The economy is in recession'
    ],
    correctAnswer: 2,
    explanation: 'An inflationary gap exists when actual GDP exceeds potential GDP, putting upward pressure on prices.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-17',
    question: 'The classical range of the aggregate supply curve is',
    options: [
      'Horizontal',
      'Vertical',
      'Upward sloping',
      'Downward sloping'
    ],
    correctAnswer: 1,
    explanation: 'In the classical range (long run), the aggregate supply curve is vertical at the full-employment level of output.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-18',
    question: 'The Keynesian range of the aggregate supply curve is',
    options: [
      'Horizontal',
      'Vertical',
      'Upward sloping',
      'Downward sloping'
    ],
    correctAnswer: 0,
    explanation: 'In the Keynesian range (when there is significant unemployment), the aggregate supply curve is horizontal, meaning output can increase without price increases.',
    unit: 'Unit 3: National Income and Price Determination'
  },
  {
    id: 'macro-3-19',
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
  {
    id: 'macro-3-20',
    question: 'The quantity theory of money suggests that',
    options: [
      'Money supply has no effect on prices',
      'Velocity of money is constant',
      'Inflation occurs when money supply grows faster than output',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'The quantity theory of money (MV = PY) suggests that inflation results when the money supply grows faster than real output.',
    unit: 'Unit 3: National Income and Price Determination'
  },

  // Additional Unit 4 Questions (to reach 20 total)
  {
    id: 'macro-4-9',
    question: 'The Federal Reserve\'s primary tool for controlling the money supply is',
    options: [
      'Setting tax rates',
      'Open market operations',
      'Setting the federal budget',
      'Regulating wages'
    ],
    correctAnswer: 1,
    explanation: 'Open market operations - buying and selling government securities - is the Fed\'s primary tool for controlling the money supply.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-10',
    question: 'The discount rate is the interest rate',
    options: [
      'Banks charge each other for overnight loans',
      'The Fed charges banks for loans',
      'Banks pay on savings deposits',
      'The government pays on Treasury bonds'
    ],
    correctAnswer: 1,
    explanation: 'The discount rate is the interest rate at which the Federal Reserve lends money directly to banks.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-11',
    question: 'The reserve requirement refers to',
    options: [
      'The amount of money banks must hold in cash',
      'The percentage of deposits banks must keep as reserves',
      'The interest rate on bank loans',
      'The Fed\'s target for the money supply'
    ],
    correctAnswer: 1,
    explanation: 'The reserve requirement is the percentage of deposits that banks must hold as reserves (either as vault cash or deposits at the Fed).',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-12',
    question: 'The money multiplier formula is',
    options: [
      '1 / velocity of money',
      '1 / reserve requirement',
      'Reserve requirement × money supply',
      'Money supply / reserve requirement'
    ],
    correctAnswer: 1,
    explanation: 'The money multiplier equals 1 divided by the reserve requirement, showing how much the money supply can increase from an initial deposit.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-13',
    question: 'M1 money supply includes',
    options: [
      'Only currency',
      'Currency and demand deposits',
      'Currency, demand deposits, and savings deposits',
      'All financial assets'
    ],
    correctAnswer: 1,
    explanation: 'M1 includes currency in circulation and demand deposits (checking accounts) that can be used directly for transactions.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-14',
    question: 'M2 money supply includes M1 plus',
    options: [
      'Large time deposits',
      'Savings deposits, money market deposits, and mutual funds',
      'Government bonds',
      'Stock certificates'
    ],
    correctAnswer: 1,
    explanation: 'M2 includes M1 plus savings deposits, small time deposits, and money market mutual funds.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-15',
    question: 'The velocity of money measures',
    options: [
      'How fast money circulates in the economy',
      'How much money is in circulation',
      'How fast prices are rising',
      'How fast the money supply is growing'
    ],
    correctAnswer: 0,
    explanation: 'The velocity of money measures how many times each dollar is spent and re-spent in a year.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-16',
    question: 'Fractional reserve banking allows banks to',
    options: [
      'Keep all deposits as reserves',
      'Lend out excess reserves',
      'Only accept deposits from the government',
      'Set interest rates for all borrowers'
    ],
    correctAnswer: 1,
    explanation: 'Fractional reserve banking allows banks to keep only a fraction of deposits as reserves and lend out the rest, creating money through the multiplier effect.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-17',
    question: 'The federal funds rate is',
    options: [
      'The rate banks charge consumers',
      'The rate banks charge each other for overnight loans',
      'The rate the Fed charges banks',
      'The rate banks pay on savings'
    ],
    correctAnswer: 1,
    explanation: 'The federal funds rate is the interest rate at which banks lend reserves to each other overnight in the federal funds market.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-18',
    question: 'Quantitative easing involves',
    options: [
      'Raising interest rates',
      'Buying long-term securities',
      'Selling government bonds',
      'Increasing reserve requirements'
    ],
    correctAnswer: 1,
    explanation: 'Quantitative easing involves large-scale purchases of long-term securities by the Fed to increase the money supply when short-term rates are near zero.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-19',
    question: 'The three functions of money are',
    options: [
      'Store of value, unit of account, and medium of exchange',
      'Investment vehicle, collateral, and currency',
      'Commodity, store of value, and investment',
      'Currency, investment, and commodity'
    ],
    correctAnswer: 0,
    explanation: 'Money serves as a medium of exchange, unit of account, and store of value.',
    unit: 'Unit 4: Financial Sector'
  },
  {
    id: 'macro-4-20',
    question: 'The Federal Reserve was created to',
    options: [
      'Set tax policy',
      'Provide a stable banking system',
      'Manage the federal budget',
      'Regulate international trade'
    ],
    correctAnswer: 1,
    explanation: 'The Federal Reserve was established in 1913 to provide a safe, flexible, and stable monetary and financial system.',
    unit: 'Unit 4: Financial Sector'
  },

  // Additional Unit 5 Questions (to reach 20 total)
  {
    id: 'macro-5-9',
    question: 'Fiscal policy refers to',
    options: [
      'The Fed\'s control of interest rates',
      'Government decisions about spending and taxation',
      'Bank regulation and supervision',
      'International trade agreements'
    ],
    correctAnswer: 1,
    explanation: 'Fiscal policy involves government decisions about taxation and spending to influence economic activity.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-10',
    question: 'Expansionary fiscal policy includes',
    options: [
      'Increasing taxes and decreasing spending',
      'Decreasing taxes and increasing spending',
      'Balancing the budget',
      'Both increasing taxes and spending'
    ],
    correctAnswer: 1,
    explanation: 'Expansionary fiscal policy involves tax cuts and/or increased government spending to stimulate economic activity.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-11',
    question: 'The crowding-out effect suggests that',
    options: [
      'Government spending always increases GDP',
      'Government borrowing may reduce private investment',
      'Taxes have no effect on the economy',
      'Government spending is always more effective than tax cuts'
    ],
    correctAnswer: 1,
    explanation: 'The crowding-out effect occurs when government borrowing increases interest rates, reducing private investment spending.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-12',
    question: 'The Phillips curve shows the relationship between',
    options: [
      'Inflation and GDP',
      'Unemployment and GDP',
      'Inflation and unemployment',
      'Interest rates and investment'
    ],
    correctAnswer: 2,
    explanation: 'The Phillips curve illustrates the short-run trade-off between inflation and unemployment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-13',
    question: 'Supply-side fiscal policy focuses on',
    options: [
      'Increasing government purchases',
      'Tax cuts to increase incentives for production',
      'Increasing interest rates',
      'Decreasing the money supply'
    ],
    correctAnswer: 1,
    explanation: 'Supply-side policies aim to increase aggregate supply through measures like tax cuts that incentivize work, saving, and investment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-14',
    question: 'Automatic stabilizers include',
    options: [
      'Congressional budget decisions',
      'Changes in the money supply',
      'Progressive income taxes and unemployment benefits',
      'Changes in interest rates'
    ],
    correctAnswer: 2,
    explanation: 'Automatic stabilizers like progressive taxes and unemployment benefits automatically adjust with economic conditions without requiring new legislation.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-15',
    question: 'The government spending multiplier is',
    options: [
      'Always equal to 1',
      'Larger than the tax multiplier',
      'Smaller than the tax multiplier',
      'Equal to the tax multiplier'
    ],
    correctAnswer: 1,
    explanation: 'The spending multiplier is larger than the tax multiplier because government spending directly increases aggregate demand.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-16',
    question: 'Monetary policy is conducted by',
    options: [
      'Congress',
      'The President',
      'The Federal Reserve',
      'The Treasury Department'
    ],
    correctAnswer: 2,
    explanation: 'The Federal Reserve (the Fed) is responsible for conducting monetary policy in the United States.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-17',
    question: 'Contractionary monetary policy includes',
    options: [
      'Buying government securities',
      'Lowering the discount rate',
      'Raising interest rates',
      'Decreasing reserve requirements'
    ],
    correctAnswer: 2,
    explanation: 'Contractionary monetary policy involves raising interest rates to reduce aggregate demand and combat inflation.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-18',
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
  {
    id: 'macro-5-19',
    question: 'The natural rate of unemployment is',
    options: [
      'Zero percent',
      'The rate during recessions',
      'The rate consistent with stable inflation',
      'Always changing'
    ],
    correctAnswer: 2,
    explanation: 'The natural rate of unemployment is the rate consistent with stable inflation, including frictional and structural unemployment.',
    unit: 'Unit 5: Stabilization Policies'
  },
  {
    id: 'macro-5-20',
    question: 'Discretionary fiscal policy requires',
    options: [
      'No government action',
      'Automatic adjustments',
      'Congressional action',
      'Federal Reserve action'
    ],
    correctAnswer: 2,
    explanation: 'Discretionary fiscal policy requires deliberate actions by Congress and the President, such as passing new tax or spending legislation.',
    unit: 'Unit 5: Stabilization Policies'
  },

  // Additional Unit 6 Questions (to reach 20 total)
  {
    id: 'macro-6-9',
    question: 'A trade surplus occurs when',
    options: [
      'Exports exceed imports',
      'Imports exceed exports',
      'Trade is balanced',
      'There is no international trade'
    ],
    correctAnswer: 0,
    explanation: 'A trade surplus occurs when a country\'s exports exceed its imports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-10',
    question: 'Currency depreciation makes domestic goods',
    options: [
      'More expensive for foreigners',
      'Cheaper for foreigners',
      'The same price for foreigners',
      'Unavailable to foreigners'
    ],
    correctAnswer: 1,
    explanation: 'Currency depreciation makes domestic goods cheaper for foreigners, increasing exports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-11',
    question: 'The current account includes',
    options: [
      'Only merchandise trade',
      'Trade in goods, services, and income',
      'Only capital flows',
      'Only official reserves'
    ],
    correctAnswer: 1,
    explanation: 'The current account includes trade in goods and services, investment income, and transfer payments.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-12',
    question: 'Net exports equal',
    options: [
      'Exports + imports',
      'Exports - imports',
      'Imports - exports',
      'Exports ÷ imports'
    ],
    correctAnswer: 1,
    explanation: 'Net exports (NX) are calculated as exports minus imports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-13',
    question: 'Purchasing power parity suggests that',
    options: [
      'Exchange rates are set by governments',
      'Identical goods should cost the same in different countries',
      'Countries should avoid trade',
      'Exchange rates should be fixed'
    ],
    correctAnswer: 1,
    explanation: 'Purchasing power parity theory suggests that exchange rates should adjust so that identical goods cost the same in different countries.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-14',
    question: 'Absolute advantage means a country can',
    options: [
      'Produce at lower opportunity cost',
      'Produce more output with given resources',
      'Export more than others',
      'Set trade policies'
    ],
    correctAnswer: 1,
    explanation: 'Absolute advantage occurs when a country can produce more of a good with the same amount of resources than another country.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-15',
    question: 'Comparative advantage means a country should',
    options: [
      'Produce all goods more efficiently',
      'Specialize in goods with lowest opportunity cost',
      'Avoid international trade',
      'Impose high tariffs'
    ],
    correctAnswer: 1,
    explanation: 'Comparative advantage suggests countries should specialize in producing goods where they have the lowest opportunity cost.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-16',
    question: 'A tariff on imports',
    options: [
      'Increases consumer prices',
      'Decreases consumer prices',
      'Has no effect on prices',
      'Only affects government revenue'
    ],
    correctAnswer: 0,
    explanation: 'Tariffs increase the price of imported goods, which raises consumer prices and protects domestic producers.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-17',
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
    id: 'macro-6-18',
    question: 'The balance of payments must always',
    options: [
      'Be positive',
      'Be negative',
      'Balance to zero',
      'Equal exports'
    ],
    correctAnswer: 2,
    explanation: 'The balance of payments always balances to zero because it records all international transactions, with any deficit in one account offset by a surplus in another.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-19',
    question: 'An increase in foreign income will',
    options: [
      'Decrease demand for domestic exports',
      'Increase demand for domestic exports',
      'Have no effect on trade',
      'Only affect domestic prices'
    ],
    correctAnswer: 1,
    explanation: 'Higher foreign income increases demand for imports from other countries, including domestic exports.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  },
  {
    id: 'macro-6-20',
    question: 'Exchange rates are determined by',
    options: [
      'Government policy only',
      'Supply and demand in foreign exchange markets',
      'The Federal Reserve only',
      'Fixed rates set by international agreement'
    ],
    correctAnswer: 1,
    explanation: 'In a flexible exchange rate system, exchange rates are determined by supply and demand in the foreign exchange market.',
    unit: 'Unit 6: Open Economy - International Trade and Finance'
  }
];

export default macroMCQQuestions;
