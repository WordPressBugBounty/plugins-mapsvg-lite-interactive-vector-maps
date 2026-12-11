<?php

namespace MapSVG;

/**
 * Google API keys Controller.
 * Contains just one "update" method that updates API keys in the database.
 * @package MapSVG
 */
class GoogleApiKeysController extends Controller {

	public static function update($request){

		$maps_api_key = $request['mapsApiKey'] ?? '';
		$geocoding_api_key = $request['geocodingApiKey'] ?? '';
		if (!is_string($maps_api_key) || !is_string($geocoding_api_key)) {
			return self::render(['error' => 'Invalid Google API key'], 400);
		}
		$maps_api_key = trim($maps_api_key);
		$geocoding_api_key = trim($geocoding_api_key);
		if($maps_api_key){
			Options::set('google_api_key', $maps_api_key);
		}
		if($geocoding_api_key){
			Options::set('google_geocoding_api_key', $geocoding_api_key);
		}

		return self::render(array('status'=>'OK'));
	}
}
