import { Client, Databases, ID, Query } from "react-native-appwrite";

//track the searches made by user
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!; //! denotes typescript string || undefined

const client = new Client()
  .setEndpoint("https://nyc.cloud.appwrite.io/v1") //default appwrite endpoint
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!); //choose project by this project id

const database = new Databases(client); // client on which we want to initialize database on

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database?.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [Query.equal("searchTerm", query)] // fixed typo too!
    );
    console.log(result);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];
      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        {
          count: existingMovie.count + 1,
        }
      );
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie?.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`, // fixed hardcoded 500
      });
    }

    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database?.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);
    return result.documents as unknown as TrendingMovie[]; // so the typescript wil understand it that the type of both is unknown
  } catch (error) {
    console.log(error);
    return undefined;
  }
};
