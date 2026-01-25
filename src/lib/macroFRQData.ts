// AP Macroeconomics FRQ Questions Database

export const macroFRQQuestions = [
  {
    id: 'macro-frq-1',
    title: 'FRQ 1: Fiscal and Monetary Policy',
    prompt: `Assume the economy of Country X is currently operating below full employment.

(a) Draw a correctly labeled graph of the long-run aggregate supply, short-run aggregate supply, and aggregate demand curves, and show each of the following:
    (i) Current output and price level, labeled Y1 and PL1
    (ii) Full-employment output, labeled Yf

(b) Assume Country X's government takes no policy action. In the long run, will the short-run aggregate supply curve shift right, shift left, or remain the same? Explain.

(c) Assume instead that Country X's government increases spending. On your graph in part (a), show the effect of the increase in government spending on the equilibrium price level and output.

(d) As a result of the increase in government spending in part (c), what will happen to the following?
    (i) Real interest rates
    (ii) Private investment

(e) What specific open market operation could the central bank implement to return interest rates to their original level?`,
    parts: [
      { letter: 'a', question: 'Draw AD/AS graph showing current equilibrium and full employment', points: 3 },
      { letter: 'b', question: 'Explain long-run SRAS adjustment without policy', points: 2 },
      { letter: 'c', question: 'Show effect of increased government spending', points: 2 },
      { letter: 'd', question: 'Explain effects on interest rates and investment', points: 2 },
      { letter: 'e', question: 'Identify appropriate open market operation', points: 1 }
    ],
    totalPoints: 10,
    tips: [
      'Always label axes (Price Level and Real GDP) and all curves (LRAS, SRAS, AD)',
      'Show movement from one equilibrium to another with arrows',
      'For long-run adjustments, remember wages are sticky in the short run but flexible in the long run',
      'Increased government spending shifts AD right, causing crowding out through higher interest rates',
      'To lower interest rates, the Fed would buy bonds (expansionary OMO)'
    ],
    sampleAnswer: `(a) [Graph should show]:
- Vertical LRAS curve at Yf
- Downward sloping AD curve
- Upward sloping SRAS curve
- Intersection of AD and SRAS at point (Y1, PL1) to the left of Yf
- All curves and points clearly labeled

(b) The short-run aggregate supply curve will shift right in the long run. Since the economy is below full employment, there is downward pressure on wages and input prices. As wages fall, the SRAS will shift rightward until output reaches Yf.

(c) [On the graph, show]:
- AD curve shifting right to AD2
- New equilibrium at higher price level PL2 and higher output Y2
- Arrow showing the rightward shift

(d) (i) Real interest rates will increase because the government must borrow to finance the spending increase, increasing demand for loanable funds.
    (ii) Private investment will decrease due to the higher interest rates (crowding out effect).

(e) The central bank should conduct an open market purchase (buy government bonds). This injects reserves into the banking system, increasing the money supply and lowering interest rates back to their original level.`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correctly labeled axes and curves',
          '1 point for showing Y1 < Yf',
          '1 point for correct labels PL1, Y1, and Yf'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for stating SRAS shifts right',
          '1 point for explaining wages fall, reducing costs'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for showing AD shift right',
          '1 point for showing higher PL and Y'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for stating interest rates increase',
          '1 point for stating investment decreases'
        ]
      },
      {
        part: 'e',
        criteria: ['1 point for open market purchase/buy bonds']
      }
    ],
    unit: 'Units 3 & 5'
  },
  {
    id: 'macro-frq-2',
    title: 'FRQ 2: Phillips Curve and Monetary Policy',
    prompt: `Assume the economy is at full employment.

(a) Draw a correctly labeled graph of the long-run Phillips curve and the short-run Phillips curve. Label the current equilibrium unemployment rate as U1 and the current inflation rate as π1.

(b) Assume oil prices significantly increase.
    (i) On your graph in part (a), show the effect of the oil price increase on inflation and unemployment in the short run.
    (ii) Identify one fiscal policy action the government could implement to reduce unemployment.

(c) Assume instead the central bank takes action to restore full employment.
    (i) Identify one monetary policy action the central bank can take.
    (ii) Show the effect of this action on a correctly labeled graph of the money market.
    (iii) Based on the action taken in part (c)(i), what will happen to the inflation rate? Explain.`,
    parts: [
      { letter: 'a', question: 'Draw Phillips curves and label equilibrium', points: 2 },
      { letter: 'b(i)', question: 'Show effect of oil price increase', points: 1 },
      { letter: 'b(ii)', question: 'Identify fiscal policy to reduce unemployment', points: 1 },
      { letter: 'c(i)', question: 'Identify monetary policy action', points: 1 }
    ],
    totalPoints: 5,
    tips: [
      'The long-run Phillips curve is vertical at the natural rate of unemployment',
      'Supply shocks cause the SRPC to shift - oil price increases shift SRPC up/right',
      'Expansionary policies (lower taxes, increase spending, increase money supply) reduce unemployment',
      'Be careful with money market graphs - show money supply as vertical, money demand as downward sloping',
      'Expansionary policy moves economy up the SRPC - lower unemployment but higher inflation'
    ],
    sampleAnswer: `(a) [Graph should show]:
- Vertical LRPC
- Downward sloping SRPC
- Point at intersection labeled U1 and π1
- Axes labeled "Unemployment Rate" and "Inflation Rate"

(b) (i) [On the graph, show]:
- SRPC shifts up and to the right to SRPC2
- New point showing higher unemployment (U2) and higher inflation (π2)
- This is stagflation

    (ii) The government could decrease taxes or increase government spending (expansionary fiscal policy).

(c) (i) The central bank could buy bonds (open market purchase) or decrease the discount rate or decrease the reserve requirement.

    (ii) [Money market graph showing]:
- Money supply shifts right from MS1 to MS2
- Interest rate falls from r1 to r2
- Axes labeled "Interest Rate" and "Quantity of Money"

    (iii) The inflation rate will increase. The expansionary monetary policy will increase aggregate demand, moving the economy up along the short-run Phillips curve, trading higher inflation for lower unemployment.`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correctly labeled LRPC (vertical) and SRPC (downward sloping)',
          '1 point for correct labels U1 and π1'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for showing SRPC shift right and higher U and π',
          '1 point for correct fiscal policy (decrease taxes OR increase spending)'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for correct monetary policy action'
        ]
      }
    ],
    unit: 'Units 4 & 5'
  },
  {
    id: 'macro-frq-3',
    title: 'FRQ 3: International Trade and Exchange Rates',
    prompt: `Country A and Country B produce only two goods: cars and computers.

(a) Which country has the absolute advantage in producing cars? Explain using the data provided.

(b) Which country has the comparative advantage in producing computers? Explain using the opportunity cost.

(c) If the two countries specialize and trade based on comparative advantage, which country will export cars?

(d) Assume Country A's currency appreciates relative to Country B's currency.
    (i) What will happen to Country A's exports to Country B? Explain.
    (ii) What will happen to Country A's current account balance?

(e) Identify one policy Country A's central bank could implement to depreciate its currency.`,
    parts: [
      { letter: 'a', question: 'Identify absolute advantage in cars', points: 1 },
      { letter: 'b', question: 'Calculate and identify comparative advantage in computers', points: 1 },
      { letter: 'c', question: 'Identify which country exports cars', points: 1 },
      { letter: 'd', question: 'Explain effects of currency appreciation', points: 1 },
      { letter: 'e', question: 'Identify policy to depreciate currency', points: 1 }
    ],
    totalPoints: 5,
    tips: [
      'Absolute advantage: who can produce more with same resources OR use less resources',
      'Comparative advantage: who has lower opportunity cost',
      'Calculate opportunity cost: what you give up / what you gain',
      'Currency appreciation makes exports more expensive and imports cheaper',
      'To depreciate currency, increase money supply (expansionary monetary policy)'
    ],
    sampleAnswer: `(a) Country B has the absolute advantage in producing cars because it can produce more cars (100) than Country A (80) with the same resources.

(b) To find comparative advantage, calculate opportunity costs:
Country A: 1 computer costs 80/60 = 1.33 cars
Country B: 1 computer costs 100/40 = 2.5 cars
Country A has the lower opportunity cost for computers (1.33 < 2.5), so Country A has the comparative advantage in computers.

(c) Country B will export cars. Since Country A has comparative advantage in computers, Country B must have comparative advantage in cars and will therefore export them.

(d) (i) Country A's exports to Country B will decrease. The appreciation of Country A's currency makes its goods more expensive for Country B residents, reducing the quantity demanded.
    
    (ii) Country A's current account balance will decrease (or the deficit will increase). Exports decrease while imports increase due to the appreciation, worsening the current account.

(e) Country A's central bank could buy foreign currency (sell domestic currency) or implement expansionary monetary policy (buy bonds, lower discount rate, lower reserve requirement).`,
    rubric: [
      {
        part: 'a',
        criteria: ['1 point for identifying Country B and explaining it produces more cars']
      },
      {
        part: 'b',
        criteria: ['1 point for identifying Country A and showing lower opportunity cost calculation']
      },
      {
        part: 'c',
        criteria: ['1 point for identifying Country B exports cars']
      },
      {
        part: 'd',
        criteria: [
          '1 point for stating exports decrease and explaining prices rise for foreign buyers OR current account balance decreases'
        ]
      },
      {
        part: 'e',
        criteria: ['1 point for correct policy (buy foreign currency OR expansionary monetary policy)']
      }
    ],
    unit: 'Units 1 & 6'
  },
  {
    id: 'macro-frq-4',
    title: 'FRQ 4: GDP and Economic Indicators',
    prompt: `The table below shows data for Country X for a recent year.

| Category | Amount (in billions) |
|----------|---------------------|
| Consumption | 4,500 |
| Investment | 1,200 |
| Government Spending | 1,800 |
| Exports | 800 |
| Imports | 900 |

(a) Calculate Country X's GDP using the expenditure approach.

(b) Calculate Country X's net exports.

(c) Assume that during the next year, Country X experiences a recession.
    (i) What will likely happen to the unemployment rate? Explain.
    (ii) What will likely happen to the inflation rate? Explain.

(d) Identify one fiscal policy action the government could take to combat the recession and explain how it would affect GDP.`,
    parts: [
      { letter: 'a', question: 'Calculate GDP using expenditure approach', points: 1 },
      { letter: 'b', question: 'Calculate net exports', points: 1 },
      { letter: 'c', question: 'Explain effects on unemployment and inflation during recession', points: 2 },
      { letter: 'd', question: 'Identify fiscal policy action and explain GDP effect', points: 2 }
    ],
    totalPoints: 6,
    tips: [
      'GDP = C + I + G + (X - M)',
      'Net exports = Exports - Imports',
      'During recessions, unemployment typically rises due to reduced demand for labor',
      'Inflation may decrease during recessions due to reduced demand',
      'Expansionary fiscal policy (increased spending or tax cuts) increases GDP'
    ],
    sampleAnswer: `(a) GDP = C + I + G + (X - M) = 4,500 + 1,200 + 1,800 + (800 - 900) = 7,500 - 100 = 7,400 billion

(b) Net exports = Exports - Imports = 800 - 900 = -100 billion

(c) (i) The unemployment rate will likely increase. During a recession, aggregate demand decreases, leading firms to reduce production and lay off workers.
    
    (ii) The inflation rate will likely decrease. With lower aggregate demand, there is downward pressure on prices as firms compete for fewer customers.

(d) The government could increase government spending. This would directly increase the G component of GDP, stimulating aggregate demand and helping to pull the economy out of recession.`,
    rubric: [
      {
        part: 'a',
        criteria: ['1 point for correct GDP calculation (7,400)']
      },
      {
        part: 'b',
        criteria: ['1 point for correct net exports calculation (-100)']
      },
      {
        part: 'c',
        criteria: [
          '1 point for stating unemployment increases and explaining reduced demand for labor',
          '1 point for stating inflation decreases and explaining downward price pressure'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for identifying increased government spending',
          '1 point for explaining it increases G component of GDP'
        ]
      }
    ],
    unit: 'Unit 2'
  },
  {
    id: 'macro-frq-5',
    title: 'FRQ 5: Unemployment and Business Cycles',
    prompt: `The graph below shows the business cycle for Country Y.

[Assume a standard business cycle graph with peaks, troughs, expansion, and contraction phases]

(a) Define the business cycle.

(b) Identify the phase of the business cycle that Country Y is currently in if it is at point A (the trough).

(c) During the current phase, what will likely happen to each of the following?
    (i) Real GDP
    (ii) Unemployment rate

(d) Assume Country Y moves from point A to point B (the peak).
    (i) What type of unemployment might increase during this movement? Explain.
    (ii) What fiscal policy could the government implement to slow this expansion? Explain.`,
    parts: [
      { letter: 'a', question: 'Define the business cycle', points: 1 },
      { letter: 'b', question: 'Identify current business cycle phase', points: 1 },
      { letter: 'c', question: 'Explain effects on GDP and unemployment', points: 2 },
      { letter: 'd', question: 'Explain unemployment changes and fiscal policy', points: 2 }
    ],
    totalPoints: 6,
    tips: [
      'Business cycle: alternating periods of expansion and contraction in economic activity',
      'Trough is the bottom of recession, peak is the top of expansion',
      'During contraction: GDP falls, unemployment rises',
      'During expansion: GDP rises, unemployment falls (but may include frictional and structural)',
      'Contractionary fiscal policy (tax increases or spending cuts) slows expansion'
    ],
    sampleAnswer: `(a) The business cycle refers to the alternating periods of expansion and contraction in economic activity around the long-run trend.

(b) Country Y is currently in the trough phase of the business cycle.

(c) (i) Real GDP will be increasing as the economy moves out of recession.
    (ii) The unemployment rate will be decreasing as firms hire more workers to meet increasing demand.

(d) (i) Structural unemployment might increase. As the economy expands, some workers may lack the skills needed for new jobs created in growing industries.
    
    (ii) The government could increase taxes. This would reduce disposable income, decrease consumption spending, and slow the rate of economic expansion.`,
    rubric: [
      {
        part: 'a',
        criteria: ['1 point for defining business cycle as alternating expansion and contraction']
      },
      {
        part: 'b',
        criteria: ['1 point for identifying trough phase']
      },
      {
        part: 'c',
        criteria: [
          '1 point for stating GDP increases',
          '1 point for stating unemployment decreases'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for identifying structural unemployment',
          '1 point for correct fiscal policy (increase taxes) and explanation'
        ]
      }
    ],
    unit: 'Unit 2'
  },
  {
    id: 'macro-frq-6',
    title: 'FRQ 6: Inflation and Economic Indicators',
    prompt: `Country Z has experienced high inflation over the past year.

(a) Define inflation.

(b) Identify and explain two costs of inflation.

(c) The table below shows unemployment data for Country Z.

| Year | Unemployment Rate | Inflation Rate |
|------|-------------------|----------------|
| 2022 | 4.5% | 2.1% |
| 2023 | 3.8% | 4.8% |

    (i) Calculate the change in the unemployment rate from 2022 to 2023.
    (ii) Based on the data, does this represent a movement along the short-run Phillips curve or a shift of the curve? Explain.

(d) What monetary policy action could the central bank take to reduce inflation, and how would it affect the money supply?`,
    parts: [
      { letter: 'a', question: 'Define inflation', points: 1 },
      { letter: 'b', question: 'Identify and explain two costs of inflation', points: 2 },
      { letter: 'c', question: 'Analyze Phillips curve movement', points: 2 },
      { letter: 'd', question: 'Identify monetary policy to reduce inflation', points: 2 }
    ],
    totalPoints: 7,
    tips: [
      'Inflation: sustained increase in the general price level',
      'Costs of inflation: menu costs, shoe-leather costs, uncertainty, redistribution effects',
      'Phillips curve: inverse relationship between unemployment and inflation in short run',
      'Movement along curve: changes in AD, shift of curve: changes in AS or expectations',
      'Contractionary monetary policy (sell bonds) reduces money supply to fight inflation'
    ],
    sampleAnswer: `(a) Inflation is a sustained increase in the general price level of goods and services in an economy over time.

(b) Two costs of inflation are:
    - Menu costs: the costs businesses incur when changing prices
    - Shoe-leather costs: the costs consumers incur from making more frequent trips to the bank to avoid holding cash that loses value

(c) (i) Change in unemployment rate = 3.8% - 4.5% = -0.7% (decrease of 0.7 percentage points)
    
    (ii) This represents a movement along the short-run Phillips curve. As unemployment decreased, inflation increased, showing the trade-off between unemployment and inflation.

(d) The central bank could sell government bonds (open market sale). This would decrease the money supply by removing reserves from the banking system, which would increase interest rates and reduce aggregate demand to combat inflation.`,
    rubric: [
      {
        part: 'a',
        criteria: ['1 point for correct definition of inflation']
      },
      {
        part: 'b',
        criteria: ['1 point for each correctly identified and explained cost of inflation']
      },
      {
        part: 'c',
        criteria: [
          '1 point for correct calculation of unemployment change',
          '1 point for identifying movement along SRPC and explaining the trade-off'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for identifying open market sale/sell bonds',
          '1 point for explaining it decreases money supply'
        ]
      }
    ],
    unit: 'Units 2 & 5'
  }
];

export default macroFRQQuestions;
