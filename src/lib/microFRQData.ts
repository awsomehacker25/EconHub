// AP Microeconomics FRQ Questions Database

export const microFRQQuestions = [
  {
    id: 'micro-frq-1',
    title: 'FRQ 1: Supply and Demand Analysis',
    prompt: `The market for coffee is initially in equilibrium at a price of $3 per pound and a quantity of 100 pounds.

(a) Draw a correctly labeled graph of the supply and demand curves for coffee. Label the initial equilibrium price as P1 and quantity as Q1.

(b) Assume the price of tea, a substitute for coffee, increases. On your graph in part (a), show the effect of this change on the equilibrium price and quantity of coffee.

(c) Now assume that at the same time, the wages of coffee bean pickers increase. On your graph in part (b), show the combined effect of both changes on the equilibrium price and quantity of coffee.

(d) Based on your graph in part (c), state the new equilibrium price and quantity. Explain whether the change in equilibrium price is ambiguous, increases, or decreases.

(e) What would happen to consumer surplus and producer surplus as a result of these changes? Explain.`,
    parts: [
      { letter: 'a', question: 'Draw supply and demand graph with initial equilibrium', points: 2 },
      { letter: 'b', question: 'Show effect of substitute price increase', points: 2 },
      { letter: 'c', question: 'Show combined effect of both changes', points: 2 },
      { letter: 'd', question: 'State new equilibrium and explain price change', points: 2 },
      { letter: 'e', question: 'Explain changes in consumer and producer surplus', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'Always label axes (Price and Quantity) and all curves (S and D)',
      'Show shifts vs. movements along curves clearly',
      'Substitute price increase shifts demand for coffee right',
      'Higher wages shift supply left (higher costs)',
      'Combined effects: demand shifts right, supply shifts left - price definitely increases, quantity is ambiguous'
    ],
    sampleAnswer: `(a) [Graph should show]:
- Downward sloping demand curve
- Upward sloping supply curve
- Intersection at P1 and Q1
- All curves and points clearly labeled

(b) [On the graph]:
- Demand curve shifts right to D2
- New equilibrium at higher price P2 and higher quantity Q2
- Arrow showing rightward shift of demand

(c) [On the graph]:
- Supply curve shifts left to S2
- New equilibrium at P3 and Q3
- Show both shifts: D shifts right, S shifts left

(d) The new equilibrium price is P3 (higher than original P1) and quantity is Q3. The equilibrium price definitely increases because both changes push price in the same direction. The quantity change is ambiguous because one change increases quantity (higher substitute price) while the other decreases quantity (higher wages).

(e) Consumer surplus decreases because the price increases. Producer surplus may increase or decrease depending on the relative magnitudes of the shifts, but typically decreases due to higher production costs.`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correctly labeled axes and curves',
          '1 point for correct labels P1 and Q1'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for showing demand shift right',
          '1 point for showing higher P and Q'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for showing supply shift left',
          '1 point for showing both shifts on graph'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for stating price increases',
          '1 point for explaining quantity is ambiguous'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for consumer surplus decreases',
          '1 point for producer surplus explanation'
        ]
      }
    ],
    unit: 'Units 1 & 2'
  },
  {
    id: 'micro-frq-2',
    title: 'FRQ 2: Production Costs and Market Structure',
    prompt: `A perfectly competitive firm produces widgets. The firm's total cost function is TC = 100 + 10Q + 0.5Q², where Q is the quantity of widgets produced.

(a) Calculate the firm's marginal cost when it produces 10 units. Show your work.

(b) Calculate the firm's average total cost when it produces 10 units. Show your work.

(c) The market price of widgets is $25. How many units should the firm produce to maximize profit? Explain.

(d) At the profit-maximizing quantity, calculate the firm's total profit. Show your work.

(e) In the long run, what will happen to the number of firms in this market if all firms have identical cost structures? Explain.`,
    parts: [
      { letter: 'a', question: 'Calculate marginal cost at Q=10', points: 2 },
      { letter: 'b', question: 'Calculate average total cost at Q=10', points: 2 },
      { letter: 'c', question: 'Determine profit-maximizing quantity', points: 2 },
      { letter: 'd', question: 'Calculate total profit', points: 2 },
      { letter: 'e', question: 'Explain long-run market adjustment', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'MC = dTC/dQ = 10 + Q',
      'ATC = TC/Q = 100/Q + 10 + 0.5Q',
      'Profit maximization: produce where P = MC',
      'Profit = (P - ATC) × Q',
      'In perfect competition, long-run economic profit = 0'
    ],
    sampleAnswer: `(a) MC = dTC/dQ = 10 + Q
At Q = 10: MC = 10 + 10 = $20

(b) ATC = TC/Q = (100 + 10Q + 0.5Q²)/Q = 100/Q + 10 + 0.5Q
At Q = 10: ATC = 100/10 + 10 + 0.5(10) = 10 + 10 + 5 = $25

(c) The firm should produce where P = MC. Since P = $25 and MC = 10 + Q, set 25 = 10 + Q → Q = 15 units.

(d) At Q = 15: TC = 100 + 10(15) + 0.5(15)² = 100 + 150 + 0.5(225) = 100 + 150 + 112.5 = $362.5
TR = P × Q = 25 × 15 = $375
Profit = TR - TC = 375 - 362.5 = $12.5

(e) In the long run, economic profits will attract new firms to enter the market. As more firms enter, market supply increases, driving down the market price until P = ATC (break-even price). The number of firms will increase until all firms earn zero economic profit.`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correct MC formula',
          '1 point for MC = $20'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for correct ATC formula',
          '1 point for ATC = $25'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for setting P = MC',
          '1 point for Q = 15'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for correct profit calculation',
          '1 point for profit = $12.5'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for mentioning entry of new firms',
          '1 point for explaining price falls to ATC'
        ]
      }
    ],
    unit: 'Units 2 & 3'
  },
  {
    id: 'micro-frq-3',
    title: 'FRQ 3: Monopoly and Market Failure',
    prompt: `A monopoly firm faces the demand curve Q = 100 - P and has marginal cost MC = 20.

(a) Calculate the monopoly's marginal revenue when Q = 40. Show your work.

(b) Determine the profit-maximizing price and quantity for this monopoly. Show your work.

(c) Calculate the monopoly's profit at the profit-maximizing level of output.

(d) On a correctly labeled graph, show the monopoly's demand curve, marginal revenue curve, and marginal cost curve. Indicate the profit-maximizing quantity and price.

(e) Calculate the deadweight loss created by this monopoly. Show your work.`,
    parts: [
      { letter: 'a', question: 'Calculate marginal revenue at Q=40', points: 2 },
      { letter: 'b', question: 'Determine profit-maximizing P and Q', points: 2 },
      { letter: 'c', question: 'Calculate monopoly profit', points: 2 },
      { letter: 'd', question: 'Draw monopoly graph', points: 2 },
      { letter: 'e', question: 'Calculate deadweight loss', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'For linear demand Q = a - bP, MR = a - 2bQ',
      'Monopoly profit maximization: MR = MC',
      'Deadweight loss = area of triangle between demand, MC, and monopoly quantity',
      'DWL = (1/2) × (Qcompetitive - Qmonopoly) × (Pmonopoly - MC)'
    ],
    sampleAnswer: `(a) Demand: Q = 100 - P → P = 100 - Q
TR = P × Q = (100 - Q) × Q = 100Q - Q²
MR = dTR/dQ = 100 - 2Q
At Q = 40: MR = 100 - 2(40) = 100 - 80 = $20

(b) Set MR = MC: 100 - 2Q = 20 → 2Q = 80 → Q = 40
P = 100 - 40 = $60

(c) TC = 20 × 40 = $800 (since MC is constant)
TR = 60 × 40 = $2,400
Profit = 2,400 - 800 = $1,600

(d) [Graph should show]:
- Downward sloping demand curve from (0,100) to (100,0)
- MR curve starting at same intercept but twice as steep
- Horizontal MC curve at $20
- Intersection of MR and MC at Q=40, P=$60

(e) First find competitive quantity: P = MC → 100 - Q = 20 → Q = 80
DWL = (1/2) × (80 - 40) × (60 - 20) = (1/2) × 40 × 40 = $800`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correct MR formula',
          '1 point for MR = $20'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for setting MR = MC',
          '1 point for Q = 40, P = $60'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for correct profit calculation',
          '1 point for profit = $1,600'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for correct curves',
          '1 point for correct profit-maximizing point'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for finding competitive quantity',
          '1 point for DWL = $800'
        ]
      }
    ],
    unit: 'Units 4 & 6'
  },
  {
    id: 'micro-frq-4',
    title: 'FRQ 4: Factor Markets and Labor Economics',
    prompt: `A firm operates in a perfectly competitive product market and hires labor in a perfectly competitive labor market. The firm's production function is Q = 10L - 0.5L², where L is the number of workers hired. The market wage rate is $50 per worker.

(a) Calculate the marginal product of labor when the firm hires 5 workers. Show your work.

(b) Calculate the marginal revenue product of labor when the firm hires 5 workers. Show your work.

(c) How many workers should the firm hire to maximize profit? Explain.

(d) Suppose the labor market becomes a monopsony. The labor supply curve facing the firm is L = 20W, where W is the wage rate. Calculate the wage rate and number of workers the monopsony will hire. Show your work.

(e) Compare the wage rate and employment level in the monopsony compared to the competitive labor market.`,
    parts: [
      { letter: 'a', question: 'Calculate MPL at L=5', points: 2 },
      { letter: 'b', question: 'Calculate MRP at L=5', points: 2 },
      { letter: 'c', question: 'Determine profit-maximizing employment', points: 2 },
      { letter: 'd', question: 'Calculate monopsony wage and employment', points: 2 },
      { letter: 'e', question: 'Compare monopsony vs competitive outcomes', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'MPL = dQ/dL = 10 - L',
      'MRP = MPL × P (assuming P = $1 for simplicity)',
      'In competitive market: hire where MRP = W',
      'In monopsony: MFC = d(TC)/dL, hire where MRP = MFC',
      'Monopsony pays lower wage and hires fewer workers'
    ],
    sampleAnswer: `(a) MPL = dQ/dL = 10 - L
At L = 5: MPL = 10 - 5 = 5 units

(b) Assuming P = $1: MRP = MPL × P = 5 × 1 = $5

(c) The firm should hire where MRP = W. Since MRP = 10 - L and W = $50, set 10 - L = 50 → L = -40 (impossible). Since MRP decreases and starts at $10 (L=0), which is less than $50, the firm should hire 0 workers.

(d) Labor supply: L = 20W → W = L/20
Total wage cost = W × L = (L/20) × L = L²/20
MFC = d(TC)/dL = d(L²/20)/dL = L/10
Set MRP = MFC: 10 - L = L/10 → 10 = (11L)/10 → L = 100/11 ≈ 9.09
W = L/20 = 9.09/20 ≈ $0.455

(e) In the competitive market, the firm hires 0 workers at W = $50. In the monopsony, the firm hires about 9 workers at W ≈ $0.455. The monopsony pays a lower wage and employs more workers than in the competitive case.`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for correct MPL formula',
          '1 point for MPL = 5'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for MRP = MPL × P',
          '1 point for MRP = $5'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for setting MRP = W',
          '1 point for L = 0 (since MRP < W at all levels)'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for correct MFC calculation',
          '1 point for L ≈ 9.09 and W ≈ $0.455'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for lower wage in monopsony',
          '1 point for higher employment in monopsony'
        ]
      }
    ],
    unit: 'Units 5'
  },
  {
    id: 'micro-frq-5',
    title: 'FRQ 5: Market Failure and Externalities',
    prompt: `The production of electricity generates pollution, creating a negative externality. The private marginal cost (PMC) of producing electricity is PMC = 20 + 2Q, where Q is the quantity of electricity produced. The marginal social cost (MSC) is MSC = 40 + 2Q. The market demand for electricity is P = 100 - Q.

(a) Calculate the competitive market equilibrium quantity and price. Show your work.

(b) Calculate the socially optimal quantity of electricity production. Show your work.

(c) On a correctly labeled graph, show the demand curve, PMC curve, MSC curve, and indicate the competitive equilibrium and socially optimal quantity.

(d) Calculate the deadweight loss from the externality. Show your work.

(e) Describe two government policies that could achieve the socially optimal level of production.`,
    parts: [
      { letter: 'a', question: 'Calculate competitive equilibrium', points: 2 },
      { letter: 'b', question: 'Calculate socially optimal quantity', points: 2 },
      { letter: 'c', question: 'Draw graph with curves and points', points: 2 },
      { letter: 'd', question: 'Calculate deadweight loss', points: 2 },
      { letter: 'e', question: 'Describe two government policies', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'Competitive equilibrium: P = PMC',
      'Social optimum: P = MSC',
      'Deadweight loss = area of triangle between MSC, PMC, and demand',
      'Policies: Pigouvian tax, subsidy, regulation, tradable permits'
    ],
    sampleAnswer: `(a) Set P = PMC: 100 - Q = 20 + 2Q → 80 = 3Q → Q = 80/3 ≈ 26.67
P = 100 - 26.67 ≈ $73.33

(b) Set P = MSC: 100 - Q = 40 + 2Q → 60 = 3Q → Q = 20
P = 100 - 20 = $80

(c) [Graph should show]:
- Downward sloping demand from (0,100) to (100,0)
- PMC curve starting at $20, slope = 2
- MSC curve starting at $40, slope = 2
- Competitive equilibrium at Q≈26.67
- Social optimum at Q=20

(d) Deadweight loss = (1/2) × (26.67 - 20) × (80 - 73.33) ≈ (1/2) × 6.67 × 6.67 ≈ $22.23

(e) Two policies:
1. Pigouvian tax: Tax producers $20 per unit (difference between MSC and PMC), shifting PMC up to equal MSC
2. Regulation: Government mandates that producers internalize the externality, effectively shifting PMC to MSC`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for setting P = PMC',
          '1 point for Q ≈ 26.67, P ≈ $73.33'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for setting P = MSC',
          '1 point for Q = 20, P = $80'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for correct curves',
          '1 point for correct equilibrium and optimum points'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for correct DWL formula',
          '1 point for DWL ≈ $22.23'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for Pigouvian tax',
          '1 point for another policy (regulation, permits, etc.)'
        ]
      }
    ],
    unit: 'Units 2 & 6'
  },
  {
    id: 'micro-frq-6',
    title: 'FRQ 6: Oligopoly and Game Theory',
    prompt: `Two firms, A and B, compete in an oligopoly market. Each firm can choose to produce a high output or a low output. The payoff matrix below shows the profits for each firm (in millions of dollars) depending on their choices.

| Firm A / Firm B | Firm B Low Output | Firm B High Output |
|------------------|-------------------|-------------------|
| Firm A Low Output | 4, 4 | 2, 6 |
| Firm A High Output | 6, 2 | 3, 3 |

(a) What is the Nash equilibrium in this game? Explain.

(b) If the firms could collude, what would be the outcome? What profit would each firm earn?

(c) Why might firms find it difficult to maintain collusion in this oligopoly?

(d) Suppose Firm A commits to a high output strategy. How would this affect Firm B's best response?

(e) Calculate the total industry profit at the Nash equilibrium and at the collusive outcome.`,
    parts: [
      { letter: 'a', question: 'Identify Nash equilibrium', points: 2 },
      { letter: 'b', question: 'Determine collusive outcome', points: 2 },
      { letter: 'c', question: 'Explain difficulty of collusion', points: 2 },
      { letter: 'd', question: 'Analyze commitment strategy', points: 2 },
      { letter: 'e', question: 'Calculate total industry profits', points: 2 }
    ],
    totalPoints: 10,
    tips: [
      'Nash equilibrium: no player wants to change strategy given opponent\'s choice',
      'Collusion: both choose low output for higher joint profits',
      'Prisoner\'s dilemma: individual incentive to cheat on collusion',
      'Commitment can change game dynamics'
    ],
    sampleAnswer: `(a) The Nash equilibrium is both firms choosing High Output, earning $3 million each. If Firm A chooses High Output, Firm B's best response is High Output (3 > 2). If Firm B chooses High Output, Firm A's best response is High Output (3 > 2).

(b) If firms collude, both would choose Low Output, earning $4 million each. This gives higher joint profits ($8 million total) than the Nash equilibrium ($6 million total).

(c) Firms find collusion difficult because each has an incentive to cheat. If Firm A expects Firm B to choose Low Output, Firm A can choose High Output and earn $6 million instead of $4 million. The same applies to Firm B.

(d) If Firm A commits to High Output, Firm B's best response is still High Output (to get $3 million rather than $2 million). The commitment doesn't change the equilibrium because both high output is still the Nash equilibrium.

(e) Nash equilibrium total profit: 3 + 3 = $6 million
Collusive outcome total profit: 4 + 4 = $8 million`,
    rubric: [
      {
        part: 'a',
        criteria: [
          '1 point for identifying both high output',
          '1 point for explaining no incentive to deviate'
        ]
      },
      {
        part: 'b',
        criteria: [
          '1 point for both low output',
          '1 point for $4 million each'
        ]
      },
      {
        part: 'c',
        criteria: [
          '1 point for incentive to cheat',
          '1 point for prisoner\'s dilemma'
        ]
      },
      {
        part: 'd',
        criteria: [
          '1 point for B still choosing high output',
          '1 point for explanation'
        ]
      },
      {
        part: 'e',
        criteria: [
          '1 point for Nash total = $6M',
          '1 point for collusive total = $8M'
        ]
      }
    ],
    unit: 'Units 4'
  }
];