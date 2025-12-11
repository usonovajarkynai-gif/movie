// Movie Credits API Types

// Path Parameters
export interface MovieCreditsPathParams {
    movie_id: number; // int32, required
  }
  
  // Query Parameters
  export interface MovieCreditsQueryParams {
    language?: string; // Defaults to 'en-US'
  }
  
  // Cast Member Type
  export interface CastMember {
    adult: boolean; // Defaults to true
    gender: number; // Defaults to 0
    id: number; // Defaults to 0
    known_for_department: string;
    name: string;
    original_name: string;
    popularity: number; // Defaults to 0
    profile_path: string | null;
    cast_id: number; // Defaults to 0
    character: string;
    credit_id: string;
    order: number; // Defaults to 0
  }
  
  // Crew Member Type
  export interface CrewMember {
    adult: boolean; // Defaults to true
    gender: number; // Defaults to 0
    id: number; // Defaults to 0
    known_for_department: string;
    name: string;
    original_name: string;
    popularity: number; // Defaults to 0
    profile_path: string | null;
    credit_id: string;
    department: string;
    job: string;
  }
  
  // Movie Credits Response
  export interface MovieCreditsResponse {
    id: number; // Defaults to 0
    cast: CastMember[];
    crew: CrewMember[];
  }
  
  // Combined API Request Type
  export interface MovieCreditsRequest {
    pathParams: MovieCreditsPathParams;
    queryParams?: MovieCreditsQueryParams;
  }
  
  // API Response Type
  export interface MovieCreditsApiResponse {
    status: 200;
    data: MovieCreditsResponse;
  }
  