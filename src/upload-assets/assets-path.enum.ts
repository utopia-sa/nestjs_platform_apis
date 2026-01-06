export enum AssetPathEnum {
  USER_AVATAR = 'Users/{userId}/avatar',

  INSTITUTE_LOGO = 'institutes/{instituteName}/logo',
  INSTITUTE_pics = 'institutes/{instituteId}/pics',

  INSTITUTE_BRANCH_IMAGES = 'institutes/{instituteBranchName}',
}

export const assetBaseUrl = 'system/back_end/';

export enum placeHolderEnum {
  USER = '{userId}',
  INSTITUTE = '{instituteName}',

  INSTITUTE_BRANCH = '{instituteBranchName}',
}
