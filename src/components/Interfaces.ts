export interface INewRecord {
          id: string,
          category: "Income" | "Expense",
          title: string,
          date: string,
          amount:number,
          description?: string,
          source: number[]
        }