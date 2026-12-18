import { actions as Actions } from "@cocreate/elements";
import { getData, setData } from "@cocreate/utils";

const geolocationHandlers = {
	getCurrentPosition,
	watchPosition,
	clearWatch
};

// Get Current Position
/**
 *
 * @public
 * @environment client
 */
async function getCurrentPosition(action) {
	if (action.element) action.options = await getData({ form: action.element.closest("form"), prefix: "geolocation" });

	navigator.geolocation.getCurrentPosition(
		(position) => {
			action.data = {
				geoLocation: { coords: position.coords }
			};
			setActionData(action);
			dispatchEvent(action);
		},
		(error) => handleError(error, action),
		action.options
	);
}

// Watch Position
/**
 *
 * @public
 * @environment client
 */
async function watchPosition(action) {
	if (action.element) action.options = await getData({ form: action.element.closest("form"), prefix: "geolocation" });

	const watchId = navigator.geolocation.watchPosition(
		(position) => {
			// Use a closure to access `watchId`
			action.data = {
				geoLocation: {
					id: watchId, // Access `watchId` from outer scope
					coords: position.coords
				}
			};

			setActionData(action);
			dispatchEvent(action);
		},
		(error) => handleError(error, action),
		action.options
	);
}

// Clear Watch
/**
 *
 * @public
 * @environment client
 */
async function clearWatch(action) {
	if (action.element) action.options = await getData({ form: action.element.closest("form"), prefix: "geolocation" });

	if (action.options.id) {
		navigator.geolocation.clearWatch(Number(action.options.id));
		dispatchEvent(action);
	}
}

// Handle Errors
function handleError(error, action) {
	if (!action.data) action.data = { error };
	else action.data.error = error;
	console.error(`Geolocation error: ${error.message}`);
	setActionData(action);
}

function setActionData(action) {
	const form = action.element?.closest("form");
	if (form) setData({ form, prefix: "geolocation", data: action.data?.geoLocation || action.data });
}

function dispatchEvent(action) {
	action.element.dispatchEvent(
		new CustomEvent(action.endEvent, {
			detail: {
				data: action
			}
		})
	);
}

// Actions Integration
Actions.init([
	{
		name: "geoLocation",
		endEvent: "geolocation",
		callback(action) {
			geolocationHandlers[action.method](action);
		}
	}
]);

export default {
	getCurrentPosition,
	watchPosition,
	clearWatch
};

/**
 * CoCreate actions for the browser Geolocation API.
 *
 * @module geolocation
 * @environment client
 */

/**
 * Declarative actions supported or registered by this module.
 *
 * @name declarative-actions
 * @kind member
 * @actions
 * @environment client
 * @example
 * ```json
 * [
 *   {
 *     "name": "geoLocation"
 *   }
 * ]
 * ```
 */
