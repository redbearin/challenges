Write the following function:
const summarizeSales = (sales) => {
  // Your implementation
};


The function will summarize completed sales by category, calculating three separate values for each category.
1. Data definitions
Each sale object contains the following required properties:
Property	Type	Description
id	Number	Unique sale identifier
category	String	Product category
quantity	Number	Number of units sold
unitPrice	Number	Price per unit
status	String	completed, pending, or cancelled

Assume quantities and unit prices are nonnegative integers and all calculated totals are safe integers.

Sale objects may contain additional properties, such as customer or region. These properties are not used in the calculations and must not be modified.
2. Starting data
const sales = [
  {
    id: 101,
    category: "Electronics",
    quantity: 2,
    unitPrice: 500,
    status: "completed",
    region: "West"
  },
  {
    id: 102,
    category: "Furniture",
    quantity: 3,
    unitPrice: 200,
    status: "completed"
  },
  {
    id: 103,
    category: "Electronics",
    quantity: 1,
    unitPrice: 300,
    status: "completed"
  },
  {
    id: 104,
    category: "Clothing",
    quantity: 5,
    unitPrice: 40,
    status: "pending"
  },
  {
    id: 105,
    category: "Furniture",
    quantity: 2,
    unitPrice: 150,
    status: "cancelled"
  },
  {
    id: 106,
    category: "Clothing",
    quantity: 4,
    unitPrice: 50,
    status: "completed"
  },
  {
    id: 107,
    category: "Electronics",
    quantity: 3,
    unitPrice: 100,
    status: "completed"
  }
];


3. Business rules
- Include only sales whose status is "completed".
- Group completed sales by their exact category string (case-sensitive).
- Calculate totalQuantity as the sum of quantities within each category.
- Calculate totalRevenue as the sum of quantity * unitPrice within each category.
- Calculate saleCount as the number of completed sale objects within each category.
- Completed sales with zero quantity or zero unit price must still be included in saleCount.
- Categories without any completed sales must not appear in the result.
- Categories must appear in the order in which their first completed sale occurs.
- Do not mutate the input array or any of its objects.
4. Return value
Always return a new array containing one newly created summary object per qualifying category.

Each summary object must contain exactly these four properties:
{
  category: string,
  totalQuantity: number,
  totalRevenue: number,
  saleCount: number
}


The above describes the property types, not executable JavaScript.

Additional properties from the original sale objects must not be copied into the summary objects.

If the input array is empty or contains no completed sales, return a new empty array.

5. Complete expected output
Calling:
summarizeSales(sales);

Must return:
[
  {
    category: "Electronics",
    totalQuantity: 6,
    totalRevenue: 1600,
    saleCount: 3
  },
  {
    category: "Furniture",
    totalQuantity: 3,
    totalRevenue: 600,
    saleCount: 1
  },
  {
    category: "Clothing",
    totalQuantity: 4,
    totalRevenue: 200,
    saleCount: 1
  }
]

6. Implementation objectives
For this exercise, I'd like you to practice using a Map to accumulate the category summaries in a single pass through the sales array.

You may use either .reduce() or a for...of loop. I'll leave that decision to you.

Mutating the newly created summary objects inside your Map is perfectly acceptable because they are not part of the original data.