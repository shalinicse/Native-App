import { Client, Account, Databases } from 'react-native-appwrite';

//track the searches made by user
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client().setEndpoint("https://cloud.appwrite.io/v1")
.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);
export const updateSearchCount = async (query: string, movie: Movie) => {
  // const result = await
  // check if a record of that search is already been stored
  // if document is found increament searchCount feild
  // if no document is found c
  // create a new ddocument in Appwrite database -> initial it by 1
};
