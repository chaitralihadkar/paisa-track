import type { Dispatch, SetStateAction } from "react"

export interface IUserCredentials{
  id: string,
  userName: string,
  userEmail: string,
  userPassword: string,
  confirmUserPassword: string,
}

//ITransactionRecord represents allRecords array of objects
export interface ITransactionRecord{
  id: string,
  category: "Income" | "Expense",
  title: string,
  date: string,
  amount:number,
  description?: string
}

export interface IExpenseRecord extends ITransactionRecord{
  category: "Expense",
}

export interface IIncomeRecord extends ITransactionRecord{
  category: "Income"
}

export interface INoTransactionRecord{
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserIncomeRecords: IIncomeRecord[],
  setAllUserIncomeRecords : Dispatch<SetStateAction<IIncomeRecord[]>>
  allUserExpenseRecords: IExpenseRecord[]
  setAllUserExpenseRecords : Dispatch<SetStateAction<IExpenseRecord[]>>
}

export interface IAddUpdateTransactionProps {
  isOverlayOpen: boolean,
  setIsOverlayOpen: Dispatch<SetStateAction<boolean>>,
  isAddClicked: boolean,
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserIncomeRecords: IIncomeRecord[],
  setAllUserIncomeRecords: Dispatch<SetStateAction<IIncomeRecord[]>>,
  allUserExpenseRecords: IExpenseRecord[],
  setAllUserExpenseRecords: Dispatch<SetStateAction<IExpenseRecord[]>>
  selectedRecord: ITransactionRecord | null,
} 

export interface INoExpenseRecord{
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserExpenseRecords: IExpenseRecord[],
  setAllUserExpenseRecords : Dispatch<SetStateAction<IExpenseRecord[]>>
}

export interface IAddUpdateExpenseProps {
  isOverlayOpen: boolean,
  setIsOverlayOpen: Dispatch<SetStateAction<boolean>>,
  isAddClicked: boolean,
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserExpenseRecords: IExpenseRecord[],
  setAllUserExpenseRecords: Dispatch<SetStateAction<IExpenseRecord[]>>
  selectedExpenseRecord: IExpenseRecord | null,
}

export interface INoIncomeRecord{
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserIncomeRecords: IIncomeRecord[],
  setAllUserIncomeRecords : Dispatch<SetStateAction<IIncomeRecord[]>>
}

export interface IAddUpdateIncomeProps {
  isOverlayOpen: boolean,
  setIsOverlayOpen: Dispatch<SetStateAction<boolean>>,
  isAddClicked: boolean,
  allRecords: ITransactionRecord[],
  setAllRecords: Dispatch<SetStateAction<ITransactionRecord[]>>,
  allUserIncomeRecords: IIncomeRecord[],
  setAllUserIncomeRecords: Dispatch<SetStateAction<IIncomeRecord[]>>
  selectedIncomeRecord: IIncomeRecord | null,
}

export interface IEditProfile {
  isEditProfileOpen: boolean,
  setIsEditProfileOpen: Dispatch<SetStateAction<boolean>>,
}

export interface ISeriesConfig{
  dataKey: string,
  label:string,
  valueFormatter: (value: number | null) => string;
  color: string,
}

export interface IReports{
  title: string,
  subtitle: string,
  series: ISeriesConfig[],
  width: number,
}

export type IMonthRow = {
  month: string,
  "Total Balance" : number,
  Income: number,
  Expense: number,
}