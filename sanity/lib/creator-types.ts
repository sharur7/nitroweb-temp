export type CreatorProgramIdeaType = 'app' | 'server';
export type CreatorBuildDeploymentStatus = 'draft' | 'deploying' | 'deployed' | 'failed';

export interface SanityCreator {
  _id: string;
  _type: 'creator';
  mongoId: string;
  name: string | null;
  email: string | null;
  pictureUrl: string | null;
  referralId: string | null;
  referralCount: number | null;
  creditsGranted: boolean | null;
}

export interface SanityCreatorBuild {
  _id: string;
  _type: 'creatorBuild';
  mongoId: string;
  mongoCreatorId: string | null;
  mongoIdeaId: string | null;
  creatorName: string | null;
  creatorEmail: string | null;
  creatorPictureUrl: string | null;
  ideaText: string | null;
  domain: string | null;
  ideaType: CreatorProgramIdeaType | null;
  descriptionMd: string | null;
  deploymentStatus: CreatorBuildDeploymentStatus | null;
  deployedLink: string | null;
  repositoryLink: string | null;
  socialLink: string | null;
  upvoteCount: number | null;
  images: string[] | null;
}

export interface SanityCreatorIdea {
  _id: string;
  _type: 'creatorIdea';
  mongoId: string;
  idea: string | null;
  domain: string | null;
  type: CreatorProgramIdeaType | null;
  descriptionMd: string | null;
  usedCount: number | null;
}

export interface SanityCreatorBuildDetail extends SanityCreatorBuild {
  idea: SanityCreatorIdea | null;
  creator: Pick<SanityCreator, 'mongoId' | 'name' | 'pictureUrl' | 'referralId'> | null;
}

export interface SanityCreatorProfile extends SanityCreator {
  builds: SanityCreatorBuild[];
}

export interface PaginatedCreatorBuilds {
  builds: SanityCreatorBuild[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SanityCreatorListItem extends SanityCreator {
  buildCount: number | null;
}

export interface PaginatedCreators {
  creators: SanityCreatorListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
