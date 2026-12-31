import { BarChart } from "@mui/x-charts/BarChart";
import { useMemo, useState, type ChangeEvent } from "react";
import type { IMonthRow, IReports, ISeriesConfig } from "../components/Interfaces";

// Defines the structure of a transaction object.
// Every transaction must have category, amount and date.
export type Transaction = {
  category: "income" | "expense";
  amount: number | string;
  date: string;
};

// We use this to create 12 monthly objects for the chart.
const months : string[] = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

// Function that formats the amount in Indian currency format (₹ 50,000), replacing null/undefined with 0.
const valueFormatter = (value: number | null) =>
  `₹${(value ?? 0).toLocaleString("en-IN")}`;

// Common settings shared by all three charts.
const chartSetting = {
  xAxis: [
    {
      // Uses the month property from each dataset object.
      dataKey: "month",

      // Displays all month labels.
      tickLabelInterval: () => true,

      // Rotates month labels to avoid overlapping.
      tickLabelStyle: { angle: -45, textAnchor: "end" as const },
      height: 50,
    },
  ],

  // Configuration for the vertical axis.
  yAxis: [{ label: "Amount (₹)", width: 70 }],

  // Common chart height.
  height: 300,
};

// Configuration for the Total Balance bars.
const balance : ISeriesConfig = {
  dataKey: "Total Balance",
  label: "Total Balance",
  valueFormatter,
  color: "blue",
};

// Configuration for the Income bars.
const income : ISeriesConfig = {
  dataKey: "Income",
  label: "Income",
  valueFormatter,
  color: "#388e3c",
};

// Configuration for the Expense bars.
const expense : ISeriesConfig = {
  dataKey: "Expense",
  label: "Expense",
  valueFormatter,
  color: "#f4511e",
};


// Stores the configuration of all three reports.
// Each object tells us the title, subtitle, series and width.
// reduces repeated code for each object (Transaction, Income, Expense)
const reports : IReports[] = [
  {
    title: "Transaction Report",
    subtitle: "Balance - Transaction",
    series: [balance, income, expense],
    width: 400,
  },

  {
    title: "Income Record Report",
    subtitle: "Balance - Income",
    series: [balance, income],
    width: 350,
  },

  {
    title: "Expense Record Report",
    subtitle: "Balance - Expense",
    series: [balance, expense],
    width: 350,
  },
];

// Read the records saved by the Income and Expense pages
// Retrieves records from localStorage, parses them, and adds the transaction category to each record.
const loadRecords = (
  key: string,
  category: Transaction["category"],
): Transaction[] =>
  JSON.parse(localStorage.getItem(key) || "[]").map((record: Transaction) => ({
    ...record,
    category,
  }));

const Reports = () => {
  // Loads Income and Expense records from localStorage and combines them into one array.
  const [transactions] = useState(() => [
    ...loadRecords("allUserIncomeRecords", "income"),
    ...loadRecords("allUserExpenseRecords", "expense"),
  ]);

  // Stores the currently selected year.
  // Initially, the current year is selected.
  const [year, setYear] = useState<number>(new Date().getFullYear());

  // Gets unique years from transactions and sorts them newest first
  // useMemo prevents recalculation unless the transactions array changes.
  const years = useMemo(() => {
    // Gets the current year
    const currentYear : number = new Date().getFullYear();

    // Extracts the year from each transaction date, map() returns a new array containing only years.
    const transactionYears : number[] = transactions.map((transaction) =>
      new Date(transaction.date).getFullYear(),
    );

    // Removes duplicate years using set and sorts them in descending order using sort
    return [...new Set([currentYear, ...transactionYears])].sort(
      (a, b) => b - a,
    );
  }, [transactions]); // Recalculates when transactions change

  // Calculates monthly Income, Expense and Balance for the selected year
  // useMemo prevents recalculation unless the transactions and year array changes
  const dataset = useMemo<IMonthRow[]>(() => {

    // Creates 12 monthly objects with initial values of 0
    const rows : IMonthRow[] = months.map((month) => ({
      month,
      "Total Balance": 0,
      Income: 0,
      Expense: 0,
    }));

    // Loops through every transaction
    transactions.forEach((transaction) => {

      // Converts the transaction date into a Date object
      const date = new Date(transaction.date);

      // Skips transactions that don't belong to the selected year
      if (date.getFullYear() !== year) return;

      // getMonth() returns 0 for January, 1 for February, etc.
      // Finds the corresponding month in the rows array
      const row = rows[date.getMonth()];

      // If the transaction is income, add its amount to Income.
      if (transaction.category === "income")
        row.Income += Number(transaction.amount);

      // If the transaction is expense, add its amount to expense.
      else if (transaction.category === "expense")
        row.Expense += Number(transaction.amount);
    });

    // Calculates the balance for each month
    rows.forEach((row) => {
      row["Total Balance"] = row.Income - row.Expense;
    });

    // Returns the final monthly dataset for the charts.
    return rows;
  }, [transactions, year]); // Recalculates when transactions or selected year changes

  const handleYearChange = (event: ChangeEvent<HTMLSelectElement>) => {
    // Updates the year when the user selects another option.
    // Number() converts the dropdown value from string to number.
    setYear(Number(event.target.value))
  }

  return (
    <div className="min-h-screen flex flex-col items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8 text-blue-950">
      <h1 className="text-sm sm:text-xl font-bold">Reports</h1>

      <label className="flex items-center gap-2">
        Year
        <select
          className="border-2 border-blue-900 rounded-lg bg-blue-50 px-2 py-1"
          value={year}
          onChange={handleYearChange}
        >

          {/* Creates one option for every available year. */}
          {years.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>

      <div className="flex flex-col md:flex-row flex-wrap w-full justify-around">

        {/* Loops through the reports array.Creates one chart for each report object. */}
        {reports.map((report) => (
          <div key={report.title} className="flex flex-col items-center">
            <h2 className="font-semibold text-blue-900">{report.title}</h2>
            <p>{report.subtitle}</p>
            <div className="flex items-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">

              {/* Reuses the same dataset for every chart.
                  report.series decides which bars are displayed.
                  report.width decides the chart width.
                  chartSetting provides common chart settings. */}
              <BarChart
                width={report.width}
                dataset={dataset}
                series={report.series}
                {...chartSetting}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Reports;
