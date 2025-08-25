import type { Schema, Struct } from '@strapi/strapi';

export interface AboutContact extends Struct.ComponentSchema {
  collectionName: 'components_about_contacts';
  info: {
    displayName: 'Contact';
    icon: 'code';
  };
  attributes: {
    content: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutMyBlog extends Struct.ComponentSchema {
  collectionName: 'components_about_my_blogs';
  info: {
    displayName: 'MyBlog';
    icon: 'book';
  };
  attributes: {
    blogs: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'>;
  };
}

export interface AskQuestion extends Struct.ComponentSchema {
  collectionName: 'components_ask_questions';
  info: {
    displayName: 'question';
    icon: 'doctor';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedContact extends Struct.ComponentSchema {
  collectionName: 'components_shared_contacts';
  info: {
    displayName: 'Contact';
    icon: 'emotionHappy';
  };
  attributes: {
    platform: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface SharedContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_contents';
  info: {
    displayName: 'Content';
    icon: 'brush';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface SharedImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_images';
  info: {
    displayName: 'Image';
    icon: 'file';
  };
  attributes: {
    image: Schema.Attribute.Media<'files' | 'images', true> &
      Schema.Attribute.Required;
  };
}

export interface SharedInterest extends Struct.ComponentSchema {
  collectionName: 'components_shared_interests';
  info: {
    displayName: ' Interest';
    icon: 'heart';
  };
  attributes: {
    interest: Schema.Attribute.String;
  };
}

export interface SharedPostBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_post_blocks';
  info: {
    displayName: 'PostBlock';
    icon: 'pencil';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
  };
}

export interface SharedPostGallery extends Struct.ComponentSchema {
  collectionName: 'components_shared_post_galleries';
  info: {
    displayName: 'PostGallery';
    icon: 'book';
  };
  attributes: {};
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.contact': AboutContact;
      'about.my-blog': AboutMyBlog;
      'ask.question': AskQuestion;
      'shared.contact': SharedContact;
      'shared.content': SharedContent;
      'shared.image': SharedImage;
      'shared.interest': SharedInterest;
      'shared.post-block': SharedPostBlock;
      'shared.post-gallery': SharedPostGallery;
    }
  }
}
