// Params each screen will take
export type RootStackParamList = {
    ActivityList: undefined; // None
    ActivityDetail: {activityId: string}; // Activity Detail view will need an id
}