import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
  // local array db

  private readonly songs = [];

  create(song) {
    //@ts-ignore
    this.songs.push(song);
    return this.songs;
  }

  findAll() {
    // instead of doing it here, you can just use the try catch block in the controller
    // and handle the error there, so that you can return a proper response to the client

    throw new Error('Error in Db while fetching record');
    // when error comes while fetching the data from DB
    return this.songs;
  }
}
