import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  //if key "allUserIncomeRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allUserIncomeRecords, setAllUserIncomeRecords] = useState<any[]>(
    JSON.parse(localStorage.getItem("allUserIncomeRecords") || "[]"),
  );

  //if key "allUserExpenseRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allUserExpenseRecords, setAllUserExpenseRecords] = useState<any[]>(
    JSON.parse(localStorage.getItem("allUserExpenseRecords") || "[]"),
  );

  //if key "allRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allRecords, setAllRecords] = useState<any[]>(
    JSON.parse(localStorage.getItem("allRecords") || "[]"),
  );

  //initialVal is 0 , it is passed to reduce method for default prevVal;
  const initialVal = 0;

  //Total Income calculation
  // first using map method to get specific amount of objects and convert into Number data type so we can easily get sum of two numbers and not strings, then using reduce method to get sum
  const convertedIncomemount = allUserIncomeRecords.map((incomeRecord)=>{
    return Number(incomeRecord.amount)
  });
  //secondly , using reduce method to get sum of converted values (Number data type)
  const sumOfIncome = convertedIncomemount.reduce((prevVal, currentVal)=>{
    return prevVal + currentVal;
  },initialVal);


  //Total Expense calculation
  // first using map method to get specific amount of objects and convert into Number data type so we can easily get sum of two numbers and not strings, then using reduce method to get sum
  const convertedExpenseAmount = allUserExpenseRecords.map((expenseRecord)=>{
    return Number(expenseRecord.amount);
  })
  //secondly , using reduce method to get sum of converted values (Number data type)
  const sumOfExpense = convertedExpenseAmount.reduce((prevVal, currentVal)=>{
    return prevVal + currentVal;
  }, initialVal);

  //sumOfIncome and sumOfExpense is found, now let's find total balance,
  const totalBalance = sumOfIncome - sumOfExpense;

  //useEffect is used, so the commands runs once, when the component renders without any button
  useEffect(() => {
    // updatedRecords contains allUserIncomeRecords and allUserExpenseRecords data, spread operator is used so that all items can be stored individualy and not as a single item
    //It means "[...allUserIncomeRecords, ...allUserExpenseRecords]" contains all items (from index 0 to x), on the other hand, "[...allUserIncomeRecords, allUserExpenseRecords]" , allUserExpenseRecords is stored as a single element, when it itself contains all the items inside it, so it results into (only allUserIncomeRecords (index 0 to x) and allUserExpenseRecords results in index 1)
    const updatedRecords = [...allUserIncomeRecords, ...allUserExpenseRecords];

    //update AllRecords array
    setAllRecords(updatedRecords);

    //updates localStorage specific key
    localStorage.setItem("allRecords", JSON.stringify(updatedRecords));
  }, []);

  return (
    <div className="h-full sm:h-screen md:h-full flex flex-col gap-2 sm:gap-3 lg:gap-4 2xl:gap-5 justify-between px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8">
      {/* div contianing other all divs */}

      <div className="flex flex-col gap-3">
        {/* div containing intro and description */}
        <h1 className="font-bold text-blue-950 text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
          Where Did All Your Money Go?
        </h1>
        <p className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
          Wondering where your money goes? Let's find out! Keep an eye on every
          rupee, make smarter spending choices, and turn your financial goals
          into reality.
        </p>
      </div>

      <div className="flex flex-col items-center sm:justify-evenly gap-3 sm:flex-row">

        <div className="border-3 border-blue-900 rounded-2xl bg-blue-50 px-3 py-2 flex flex-col items-center">
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            Total Balance
          </div>
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            {totalBalance}
          </div>
        </div>

        <div className="border-3 border-blue-900 rounded-2xl bg-blue-50 px-3 py-2 flex flex-col items-center">
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            Total Income
          </div>
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl flex items-center gap-1">
            <span className="text-green-500 font-bold text-xl sm:text-2xl">+</span>{sumOfIncome}
          </div>
        </div>

        <div className="border-3 border-blue-900 rounded-2xl bg-blue-50 px-3 py-2 flex flex-col items-center">
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            Total Expense
          </div>
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl flex items-center gap-1">
            <span className="text-red-500 font-bold text-xl sm:text-2xl">-</span>{sumOfExpense}
          </div>
        </div>

        <div className="border-3 border-blue-900 rounded-2xl bg-blue-50 px-3 py-2 flex flex-col items-center">
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            No. of transactions
          </div>
          <div className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl">
            {allRecords.length}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:gap-6 xl:gap-8">
        <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2">
          <div className="flex flex-row justify-between font-bold">
            <div className="flex flex-row gap-2 text-blue-950">
              <h2>Recent Transactions - </h2>
              <span>
                {localStorage.getItem("allRecords") === null || localStorage.getItem("allRecords") === "[]"
                  ? (0)
                  :
                   (
                    (allRecords.length <= 5) ? (allRecords.length) : (5)
                    )}{" "}
                records{" "}
              </span>
            </div>

            {(localStorage.getItem("allRecords") === null || localStorage.getItem("allRecords") === "[]") ? (
              <button
                onClick={() => navigate("/transactions")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {(localStorage.getItem("allRecords") === null || localStorage.getItem("allRecords") === "[]")
                  ? "Add"
                  : "See all"}
              </button>
            ) : (
              <button
                onClick={() => navigate("/transactions")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {localStorage.getItem("allRecords") === null || localStorage.getItem("allRecords") === "[]"
                  ? "Add"
                  : "See all"}
              </button>
            )}
          </div>

          <table className="text-sm md:text-xl text-center border-3 border-blue-900 rounded-xl bg-blue-50">
            {(allRecords.length === 0) ? (
              <thead>
                <tr>
                  <th className="text-blue-950 font-bold">No Transaction Record</th>
                </tr>
              </thead>
              
            ) : (
              <thead>
              <tr className="border-3 border-blue-900">
                <th className="border-3 border-blue-900">Title</th>
                <th className="border-3 border-blue-900">Description</th>
                <th className="border-3 border-blue-900">Amount</th>
                <th className="border-3 border-blue-900">Date</th>
              </tr>
            </thead>
            )}

            <tbody>
             {allRecords.slice(0, 5).map((record) => {
                return (
                  <tr key={record.id}>
                    <td className="border-3 border-blue-900">
                      {record.title}
                    </td>
                    <td className="border-3 border-blue-900">
                      {record.description}
                    </td>
                    <td className="border-3 border-blue-900">
                      <div className="flex justify-center items-center gap-1">
                        {record.category == "Income" ? (
                          <>
                          <span className="text-green-500 font-bold text-xl sm:text-2xl">+</span><span>{record.amount}</span>
                          </>
                          
                        ) : (
                          <>
                          <span className="text-red-500 font-bold text-xl sm:text-2xl">-</span><span>{record.amount}</span>
                          </>
                          
                        )}
                      </div>
                    </td>
                    <td className="border-3 border-blue-900">
                      {record.date}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2">
          <div className="flex flex-row justify-between font-bold">
            <div className="flex flex-row gap-2 text-blue-950">
              <h2>Recent Income Records - </h2>
              <span>
                {localStorage.getItem("allUserIncomeRecords") === null || localStorage.getItem("allUserIncomeRecords") === "[]"
                  ? (0)
                  :
                   (
                    (allUserIncomeRecords.length <= 5) ? (allUserIncomeRecords.length) : (5)
                    )}{" "}
                records{" "}
              </span>
            </div>

            {(localStorage.getItem("allUserIncomeRecords") === null || localStorage.getItem("allUserIncomeRecords") === "[]") ? (
              <button
                onClick={() => navigate("/income")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {(localStorage.getItem("allUserIncomeRecords") === null || localStorage.getItem("allUserIncomeRecords") === "[]")
                  ? "Add"
                  : "See all"}
              </button>
            ) : (
              <button
                onClick={() => navigate("/income")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {localStorage.getItem("allUserIncomeRecords") === null || localStorage.getItem("allUserIncomeRecords") === "[]"
                  ? "Add"
                  : "See all"}
              </button>
            )}
          </div>

          <table className="text-sm md:text-xl text-center border-3 border-blue-900 rounded-xl bg-blue-50">
            {(allUserIncomeRecords.length === 0) ? (
              <thead>
                <tr>
                  <th className="text-blue-950 font-bold">No Income Record</th>
                </tr>
              </thead>
              
            ) : (
              <thead>
              <tr className="border-3 border-blue-900">
                <th className="border-3 border-blue-900">Title</th>
                <th className="border-3 border-blue-900">Description</th>
                <th className="border-3 border-blue-900">Amount</th>
                <th className="border-3 border-blue-900">Date</th>
              </tr>
            </thead>
            )}
            

            <tbody>
              {allUserIncomeRecords.slice(0, 5).map((incomeRecord) => {
                return (
                  <tr key={incomeRecord.id}>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.title}
                    </td>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.description}
                    </td>
                    <td className="border-3 border-blue-900">
                      <div className="flex justify-center items-center gap-1">
                        <span className="text-green-500 font-bold text-xl sm:text-2xl">+</span><span>{incomeRecord.amount}</span>
                      </div>
                    </td>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.date}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2">
          {/* Recent expense record */}
          <div className="flex flex-row justify-between font-bold">
            <div className="flex flex-row gap-2 text-blue-950">
              <h2>Recent Expense Records - </h2>
              <span>
                {/* checks whether there exits the key named "AllUserExpenseRecords" => (null) or is it empty => [] */}
                {(localStorage.getItem("allUserExpenseRecords") === null || localStorage.getItem("allUserExpenseRecords") === "[]")
                  ? (0)
                  :
                   (
                    (allUserExpenseRecords.length <= 5) ? (allUserExpenseRecords.length) : (5)
                    )}{" "}
                records{" "}
              </span>
            </div>

            {(localStorage.getItem("allUserExpenseRecords") === null || localStorage.getItem("allUserExpenseRecords") === "[]") ? (
              <button
                onClick={() => navigate("/expense")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {(localStorage.getItem("allUserExpenseRecords") === null || localStorage.getItem("allUserExpenseRecords") === "[]")
                  ? "Add"
                  : "See all"}
              </button>
            ) : (
              <button
                onClick={() => navigate("/expense")}
                className="border-2 rounded-xl px-1.5 bg-blue-50"
              >
                {(localStorage.getItem("allUserExpenseRecords") === null || localStorage.getItem("allUserExpenseRecords") === "[]")
                  ? "Add"
                  : "See all"}
              </button>
            )}
          </div>

          <table className="text-sm md:text-xl text-center border-3 border-blue-900 rounded-xl bg-blue-50">
            
            {(allUserExpenseRecords.length === 0) ? (
              <thead>
                <tr>
                  <th className="text-blue-950 font-bold">No Expense Record</th>
                </tr>
              </thead>
              
            ) : (
              <thead>
              <tr className="border-3 border-blue-900">
                <th className="border-3 border-blue-900">Title</th>
                <th className="border-3 border-blue-900">Description</th>
                <th className="border-3 border-blue-900">Amount</th>
                <th className="border-3 border-blue-900">Date</th>
              </tr>
            </thead>
            )}
            

            <tbody>
              {allUserExpenseRecords.slice(0, 5).map((expenseRecord) => {
                return (
                  <tr key={expenseRecord.id}>
                    <td className="border-3 border-blue-900">
                      {expenseRecord.title}
                    </td>
                    <td className="border-3 border-blue-900">
                      {expenseRecord.description}
                    </td>
                    <td className="border-3 border-blue-900">
                      <div className="flex justify-center items-center gap-1">
                        <span className="text-red-500 font-bold text-xl sm:text-2xl">-</span><span>{expenseRecord.amount}</span>
                      </div>
                    </td>
                    <td className="border-3 border-blue-900">
                      {expenseRecord.date}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={() => navigate("/reports")}
        className="w-fit font-bold border-2 border-blue-900 rounded-xl px-1.5 bg-blue-50 text-blue-950"
      >
        See Reports
      </button>
    </div>
  );
};

export default Dashboard;
