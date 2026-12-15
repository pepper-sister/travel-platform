import { gql, GraphQLClient } from "graphql-request";

const RESTORE_ACCESS_TOKEN = gql`
  mutation restoreAccessToken {
    restoreAccessToken {
      accessToken
    }
  }
`;

// 진행 중인 재발급 요청을 공유해 동시 호출 시 서버 요청이 1회만 발생하도록 함
let refreshPromise: Promise<string | undefined> | null = null;

const requestAccessToken = async (): Promise<string | undefined> => {
  try {
    const graphqlClient = new GraphQLClient("https://main-practice.codebootcamp.co.kr/graphql", {
      credentials: "include",
    });
    const result = await graphqlClient.request<{ restoreAccessToken: { accessToken: string } }>(
      RESTORE_ACCESS_TOKEN,
    );
    return result.restoreAccessToken.accessToken;
  } catch (error) {
    console.log(error);
  }
};

export const getAccessToken = (): Promise<string | undefined> => {
  if (!refreshPromise) {
    refreshPromise = requestAccessToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};
