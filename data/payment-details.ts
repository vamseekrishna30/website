export type ChargeLine = {
  label?: string
  value: string
  group?: string
}

export type FeeRow = {
  sNo: number
  feeDetail: string[]
  applicability: string[]
  orders: string[]
  charges: ChargeLine[]
  note?: string
}

export const highRiseFees: FeeRow[] = [
  {
    sNo: 1,
    feeDetail: ['DC for Land', 'DC for Building'],
    applicability: ['Applicable for all Developments'],
    orders: ['G.O.Ms.No.131 H&UD Dept. dated.25.03.1997'],
    charges: [
      { group: 'DC for Land', label: 'Residential', value: 'Rs.5.0 /m²' },
      { group: 'DC for Land', label: 'Commercial', value: 'Rs.10.0 /m²' },
      { group: 'DC for Building', label: 'Residential', value: 'Rs.12.5/m²' },
      { group: 'DC for Building', label: 'Commercial', value: 'Rs.25.0 /m²' },
    ],
  },
  {
    sNo: 2,
    feeDetail: ['Scrutiny Fee'],
    applicability: ['Applicable for all Developments'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { label: 'Along with PPA', value: 'Rs.2 /m²' },
      { label: '1st revised plan', value: 'Rs.1 /m²' },
      { label: '2nd revised plan', value: 'Rs.0.40 /m²' },
      { label: '3rd revised plan', value: 'Rs.0.20 /m²' },
      { label: 'Subsequent revised plans', value: 'Nil' },
    ],
  },
  {
    sNo: 3,
    feeDetail: ['RC for Land'],
    applicability: [
      'Applicable for regularization of unauthorized subdivision & amalgamation of lands',
    ],
    orders: ['Regularization of Unapproved Layout and Plot Rule 2017'],
    charges: [
      { label: 'Corporation', value: 'Rs.100 /m²' },
      { label: 'Municipality', value: 'Rs.60 /m²' },
      { label: 'Town Panchayat', value: 'Rs.30/m²' },
      { label: 'Panchayat Union', value: 'Rs.30 /m²' },
    ],
  },
  {
    sNo: 4,
    feeDetail: ['OSR Charges'],
    applicability: [
      'Applicable for site extent between 3000 m² & 10000 m²',
      '(Based on the parent extent as on 05.08.1975)',
    ],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: '10 % of Guideline Value' }],
  },
  {
    sNo: 5,
    feeDetail: ['SD for Building'],
    applicability: ['All Developments', 'Except Slum Board, Housing Board'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { label: 'Residential', value: 'Rs.187.50 /m²' },
      { label: 'Commercial', value: 'Rs. 375 /m²' },
    ],
    note: '(50% of I&A Charges)',
  },
  {
    sNo: 6,
    feeDetail: ['SD for Display Board'],
    applicability: ['All Developments', 'Except Slum Board, Housing Board'],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: 'Rs.10,000/-' }],
  },
  {
    sNo: 7,
    feeDetail: ['SD for Septic tank'],
    applicability: ['Development falls in unsewered area'],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: 'Rs.1000 /Dwelling Unit' }],
    note: 'For Commercial: FSI Area / 50 = Dwelling unit',
  },
  {
    sNo: 8,
    feeDetail: ['I & A charges'],
    applicability: ['All Developments'],
    orders: [
      'G.O.Ms.No.86 H&UD Dept. dated.28.03.2012.',
      'Govt. Letter No.6188/UD4(3)/2017-8 dated.13.06.2017',
    ],
    charges: [
      { label: 'Residential', value: 'Rs.375 /m²' },
      { label: 'Commercial', value: 'Rs.750 /m²' },
    ],
  },
  {
    sNo: 9,
    feeDetail: ['Premium FSI'],
    applicability: ['Excess area over and above normally permissible area'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { value: '40% of GLV of excess FSI area over normally permissible FSI area' },
    ],
  },
  {
    sNo: 10,
    feeDetail: ['Shelter charges'],
    applicability: ['FSI area more than 3000 m²'],
    orders: [
      'G.O.Ms.No.31 H&UD Dept. dated.31.01.2020',
      'G.O.Ms.No.54 H&UD Dept. dated.12.03.2020',
    ],
    charges: [
      { label: 'Residential & Industries', value: '1.1 % of GLV' },
      { label: 'Commercial & IT', value: '1.2 % of GLV' },
      { label: 'Institution', value: '1.0 % of GLV' },
    ],
    note: 'Excluding 1st 3000 m²',
  },
  {
    sNo: 11,
    feeDetail: ['MIDC Charges'],
    applicability: ['Site falls in CMWSSB areas'],
    orders: ['Office Order No 5 /2022 dated.04.03.2022'],
    charges: [{ value: 'Rs.218/m²' }],
    note: 'Within CMWSSB area',
  },
]

export const nonHighRiseFees: FeeRow[] = [
  {
    sNo: 1,
    feeDetail: ['DC for Land', 'DC for Building'],
    applicability: ['Applicable for all Developments'],
    orders: ['G.O.Ms.No.131 H&UD Dept. dated.25.03.1997'],
    charges: [
      { group: 'DC for Land', label: 'Residential (CBA)', value: 'Rs.5.0 /m²' },
      { group: 'DC for Land', label: 'Residential', value: 'Rs.4.0 /m²' },
      { group: 'DC for Land', label: 'Commercial (CBA)', value: 'Rs.10.0 /m²' },
      { group: 'DC for Land', label: 'Commercial', value: 'Rs.8.0 /m²' },
      { group: 'DC for Building', label: 'Residential (CBA)', value: 'Rs.12.5 /m²' },
      { group: 'DC for Building', label: 'Residential', value: 'Rs.10.0 /m²' },
      { group: 'DC for Building', label: 'Commercial (CBA)', value: 'Rs.25.0 /m²' },
      { group: 'DC for Building', label: 'Commercial', value: 'Rs.20.0 /m²' },
    ],
  },
  {
    sNo: 2,
    feeDetail: ['Scrutiny Fee'],
    applicability: ['Applicable for all Developments'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { label: 'Along with PPA', value: 'Rs.2 /m²' },
      { label: '1st revised plan', value: 'Rs.1 /m²' },
      { label: '2nd revised plan', value: 'Rs.0.40 /m²' },
      { label: '3rd revised plan', value: 'Rs.0.20 /m²' },
      { label: 'Subsequent revised plans', value: 'Nil' },
    ],
  },
  {
    sNo: 3,
    feeDetail: ['RC for Land'],
    applicability: [
      'Applicable for regularization of unauthorized subdivision & amalgamation of lands',
    ],
    orders: ['Regularization of Unapproved Layout and Plot Rule 2017'],
    charges: [
      { label: 'Corporation', value: 'Rs.100 /m²' },
      { label: 'Municipality', value: 'Rs.60 /m²' },
      { label: 'Town Panchayat', value: 'Rs.30/m²' },
      { label: 'Panchayat Union', value: 'Rs.30 /m²' },
    ],
  },
  {
    sNo: 4,
    feeDetail: ['OSR Charges'],
    applicability: [
      'Applicable for site extent between 3000 m² & 10000 m²',
      '(Based on the parent extent as on 05.08.1975)',
    ],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: '10 % of Guideline Value' }],
  },
  {
    sNo: 5,
    feeDetail: ['SD for Building'],
    applicability: ['All Developments', 'Except Slum Board, Housing Board'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { label: 'Residential', value: 'Rs.187.50 /m²' },
      { label: 'Commercial', value: 'Rs.187.50 /m²' },
    ],
    note: '(50% of I&A Charges)',
  },
  {
    sNo: 6,
    feeDetail: ['SD for Display Board'],
    applicability: ['All Developments', 'Except Slum Board, Housing Board'],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: 'Rs.10,000/-' }],
  },
  {
    sNo: 7,
    feeDetail: ['SD for Septic tank'],
    applicability: ['Development falls in unsewered area'],
    orders: ['TNCDBR, 2019'],
    charges: [{ value: 'Rs.1000 /Dwelling Unit' }],
    note: 'For Commercial: FSI Area / 50 = Dwelling unit',
  },
  {
    sNo: 8,
    feeDetail: ['I & A charges'],
    applicability: ['All Developments'],
    orders: [
      'G.O.Ms.No.86 H&UD Dept. dated.28.03.2012.',
      'Govt. Letter No.6188/UD4(3)/2017-8 dated.13.06.2017',
    ],
    charges: [
      { label: 'Residential', value: 'Rs.375 /m²' },
      { label: 'Commercial', value: 'Rs.375 /m²' },
    ],
  },
  {
    sNo: 9,
    feeDetail: ['Premium FSI'],
    applicability: ['Excess area over and above normally permissible area'],
    orders: ['TNCDBR, 2019'],
    charges: [
      { value: '50% of GLV of excess FSI area over normally permissible FSI area' },
    ],
  },
  {
    sNo: 10,
    feeDetail: ['Shelter charges'],
    applicability: ['FSI area more than 3000 m²'],
    orders: [
      'G.O.Ms.No.31 H&UD Dept. dated.31.01.2020',
      'G.O.Ms.No.54 H&UD Dept. dated.12.03.2020',
    ],
    charges: [
      { label: 'Residential & Industries', value: '1.1 % of GLV' },
      { label: 'Commercial & IT', value: '1.2 % of GLV' },
      { label: 'Institution', value: '1.0 % of GLV' },
    ],
    note: 'Excluding 1st 3000 m²',
  },
  {
    sNo: 11,
    feeDetail: ['MIDC Charges'],
    applicability: ['Site falls in CMWSSB areas'],
    orders: ['Office Order No 4 /2025 dated.28.03.2025'],
    charges: [{ value: 'Rs.290/m²' }],
    note: 'Within CMWSSB area',
  },
]

export const completionHighRiseFees: FeeRow[] = [
  {
    sNo: 1,
    feeDetail: ['DC for Building'],
    applicability: ['Applicable for all Developments'],
    orders: ['G.O.Ms.No.131 H&UD Dept. dated.25.03.1997'],
    charges: [
      { label: 'Residential', value: 'Rs.12.5/m²' },
      { label: 'Commercial', value: 'Rs.25.0 /m²' },
    ],
  },
  {
    sNo: 2,
    feeDetail: ['I & A charges'],
    applicability: ['All Developments'],
    orders: [
      'G.O.Ms.No.86 H&UD Dept. dated.28.03.2012.',
      'Govt. Letter No.6188/UD4(3)/2017-8 dated.13.06.2017',
    ],
    charges: [
      { label: 'Residential', value: 'Rs.375 /m²' },
      { label: 'Commercial', value: 'Rs.750 /m²' },
    ],
  },
  {
    sNo: 3,
    feeDetail: ['Shelter charges'],
    applicability: ['FSI area more than 3000 m²'],
    orders: [
      'G.O.Ms.No.31 H&UD Dept. dated.31.01.2020',
      'G.O.Ms.No.54 H&UD Dept. dated.12.03.2020',
    ],
    charges: [
      { label: 'Residential & Industries', value: '1.1 % of GLV' },
      { label: 'Commercial & IT', value: '1.2 % of GLV' },
      { label: 'Institution', value: '1.0 % of GLV' },
    ],
    note: 'Excluding 1st 3000 m²',
  },
]

export const completionNonHighRiseFees: FeeRow[] = [
  {
    sNo: 1,
    feeDetail: ['DC for Building'],
    applicability: ['Applicable for all Developments'],
    orders: ['G.O.Ms.No.131 H&UD Dept. dated.25.03.1997'],
    charges: [
      { label: 'Residential (CBA)', value: 'Rs.12.5/m²' },
      { label: 'Residential', value: 'Rs.10.0/m²' },
      { label: 'Commercial (CBA)', value: 'Rs.25.0 /m²' },
      { label: 'Commercial', value: 'Rs.20.0/m²' },
    ],
  },
  {
    sNo: 2,
    feeDetail: ['I & A charges'],
    applicability: ['All Developments'],
    orders: [
      'G.O.Ms.No.86 H&UD Dept. dated.28.03.2012.',
      'Govt. Letter No.6188/UD4(3)/2017-8 dated.13.06.2017',
    ],
    charges: [
      { label: 'Residential', value: 'Rs.375 /m²' },
      { label: 'Commercial', value: 'Rs.375/m²' },
    ],
  },
  {
    sNo: 3,
    feeDetail: ['Shelter charges'],
    applicability: ['FSI area more than 3000 m²'],
    orders: [
      'G.O.Ms.No.31 H&UD Dept. dated.31.01.2020',
      'G.O.Ms.No.54 H&UD Dept. dated.12.03.2020',
    ],
    charges: [
      { label: 'Residential & Industries', value: '1.1 % of GLV' },
      { label: 'Commercial & IT', value: '1.2 % of GLV' },
      { label: 'Institution', value: '1.0 % of GLV' },
    ],
    note: 'Excluding 1st 3000 m²',
  },
]
