import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {useCaseType} from './useCaseType'
import {clientCaseStudyType} from './clientCaseStudyType'
import {eventType} from './eventType'
import {authorType} from './authorType'
import {tagType} from './tagType'
import {tutorialType} from './tutorialType'
import {developerTestimonialType} from './developerTestimonialType'
import {clientLogoType} from './clientLogoType'
import {landingPageHighlightType} from './landingPageHighlightType'
import {creatorType} from './creatorType'
import {creatorBuildType} from './creatorBuildType'
import {creatorIdeaType} from './creatorIdeaType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    useCaseType,
    clientCaseStudyType,
    eventType,
    authorType,
    tagType,
    tutorialType,
    developerTestimonialType,
    clientLogoType,
    landingPageHighlightType,
    creatorType,
    creatorBuildType,
    creatorIdeaType,
  ],
}




