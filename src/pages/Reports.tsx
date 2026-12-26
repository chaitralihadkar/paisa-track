import { BarChart } from "@mui/x-charts/BarChart";
import { useMemo, useState } from "react";

export type Transaction = {
  category: "income" | "expense";
  amount: number | string;
  date: string;
};

const Months = [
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

// Function that formats the amount in Indian currency format (₹), replacing null/undefined with 0.
const valueFormatter = (value: number | null) =>
  `₹${(value ?? 0).toLocaleString("en-IN")}`;

const chartSetting = {
  xAxis: [
    {
      dataKey: "month",
      tickLabelInterval: () => true,
      tickLabelStyle: { angle: -45, textAnchor: "end" as const },
      height: 50,
    },
  ],
  yAxis: [{ label: "Amount (₹)", width: 70 }],
  height: 300,
};

const balance = {
  dataKey: "Total Balance",
  label: "Total Balance",
  valueFormatter,
  color: "blue",
};
const income = {
  dataKey: "Income",
  label: "Income",
  valueFormatter,
  color: "#388e3c",
};
const expense = {
  dataKey: "Expense",
  label: "Expense",
  valueFormatter,
  color: "#f4511e",
};

const reports = [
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
// Retrieves records from localStorage, parses them, and adds the transaction type to each record.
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

  const [year, setYear] = useState(new Date().getFullYear());

  // Gets unique years from transactions and sorts them newest first
  // useMemo prevents recalculation unless the transactions array changes.
  const years = useMemo(() => {
    // Gets the current year
    const currentYear = new Date().getFullYear();

    // Extracts the year from each transaction date
    const transactionYears = transactions.map((transaction) =>
      new Date(transaction.date).getFullYear(),
    );

    // Removes duplicate years using set and sorts them in descending order using sort
    return [...new Set([currentYear, ...transactionYears])].sort(
      (a, b) => b - a,
    );
  }, [transactions]); // Recalculates when transactions change

  // Calculates monthly Income, Expense and Balance for the selected year
  const dataset = useMemo(() => {
    // Creates 12 monthly objects with initial values of 0
    const rows = Months.map((month) => ({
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

      // Finds the corresponding month in the rows array
      const row = rows[date.getMonth()];

      // Adds the amount to the monthly Income
      if (transaction.category === "income")
        row.Income += Number(transaction.amount);
      // Adds the amount to the monthly Expense
      else if (transaction.category === "expense")
        row.Expense += Number(transaction.amount);
    });

    // Calculates the balance for each month
    rows.forEach((row) => {
      row["Total Balance"] = row.Income - row.Expense;
    });

    // Returns the final monthly data
    return rows;
  }, [transactions, year]); // Recalculates when transactions or selected year changes

  return (
    <div className="w-screen h-full lg:h-screen flex flex-col items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8 text-blue-950">
      <h1 className="text-sm sm:text-xl font-bold">Reports</h1>

      <label className="flex items-center gap-2">
        Year
        <select
          className="border-2 border-e-blue-900 rounded-lg bg-blue-50 px-2 py-1"
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
        >
          {years.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>

      <div className="flex flex-col md:flex-row flex-wrap w-full justify-around">
        {reports.map((report) => (
          <div key={report.title} className="flex flex-col items-center">
            <h2 className="font-semibold text-blue-900">{report.title}</h2>
            <p>{report.subtitle}</p>
            <div className="flex items-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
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


      {/* <div className="flex flex-col md:flex-row  flex-wrap w-full justify-around">
        <div className="flex flex-col items-center">
          <h2 className="font-semibold text-blue-900">Transaction Report</h2>

          <p>Balance - Transaction</p>

          <div className="flex gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center text-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
            <BarChart
              width={400}
              dataset={dataset}
              series={[
                {
                  dataKey: "Total Balance",
                  label: "Total Balance",
                  valueFormatter,
                  color: "blue",
                },
                {
                  dataKey: "Income",
                  label: "Income",
                  valueFormatter,
                  color: "#388e3c",
                },
                {
                  dataKey: "Expense",
                  label: "Expense",
                  valueFormatter,
                  color: "#f4511e",
                },
              ]}
              {...chartSetting}
            />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="font-semibold text-blue-900">Income Record Report</h2>

          <p>Balance - Income</p>

          <div className="flex gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center text-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
            <BarChart
              width={350}
              dataset={dataset}
              series={[
                {
                  dataKey: "Total Balance",
                  label: "Total Balance",
                  valueFormatter,
                  color: "blue",
                },
                {
                  dataKey: "Income",
                  label: "Income",
                  valueFormatter,
                  color: "#388e3c",
                },
              ]}
              {...chartSetting}
            />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="font-semibold text-blue-900">Expense Record Report</h2>

          <p>Balance - Expense</p>

          <div className="flex gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center text-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
            <BarChart
              width={350}
              dataset={dataset}
              series={[
                {
                  dataKey: "Total Balance",
                  label: "Total Balance",
                  valueFormatter,
                  color: "blue",
                },
                {
                  dataKey: "Expense",
                  label: "Expense",
                  valueFormatter,
                  color: "#f4511e",
                },
              ]}
              {...chartSetting}
            />
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Reports;
