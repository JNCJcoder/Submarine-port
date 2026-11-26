import capitalize from "./Utils/Capitalize.js";

class KeyHandler
{
    constructor(canvas)
    {
		this.canvas = canvas;
		this.touchedPos = { x: 0, y: 0 };
		this.touching = false;
        this.keys = {};
		this.supportedKeys = {
		  ArrowUp: true,
		  ArrowDown: true,
		  Enter: true,
		  P: true,
		};

        window.addEventListener('keyup', (event) => {
			const key = capitalize(event.key);
			if (!this.supportedKeys[key]) return;
			event.preventDefault();

			this.keys[key] = false;
		});

		window.addEventListener('keydown', (event) => {
			const key = capitalize(event.key);
			if (!this.supportedKeys[key]) return;
			if (event.repeat) return;
			event.preventDefault();

			this.keys[key] = true;
		});

		window.addEventListener("pointerdown", (event) => {
			event.preventDefault();

			const rect = this.canvas.getBoundingClientRect();

			this.touchedPos.x = (event.clientX - rect.left) * (this.canvas.width / rect.width);
  			this.touchedPos.y = (event.clientY - rect.top) * (this.canvas.height / rect.height);

			this.touching = true;
		});

		window.addEventListener("pointerup", (event) => {
			event.preventDefault();

			this.touching = false;
		});

		window.addEventListener("pointercancel", (event) => {
			event.preventDefault();

			this.touching = false;
		});
    }

	/**
	 * IsPressed
	 * @param {string} key
	 * @returns {boolean}
	 */
	isPressed(key)
	{
		return this.keys[key];
	}

	/**
	 * IsDown
	 * @param {string} key
	 * @returns {boolean}
	 */
	isDown(key)
	{
		const status = this.keys[key];
		this.keys[key] = false;
		return status;
	}

	/**
	 * Release
	 * @param {string} key 
	 */
	release(key)
	{
		this.keys[key] = false;
		/**/
		this.touchedPos.x = 0;
		this.touchedPos.y = 0;
		this.touching = false;
	}

	/**
	 * Was Pressed
	 * @param {{x: number, y: number, width: number, height: number}} area
	 */
	wasPressed(area)
	{
		const insideAreaX = this.touchedPos.x >= area.x && this.touchedPos.x <= area.x + area.width;
		const insideAreaY = this.touchedPos.y >= area.y && this.touchedPos.y <= area.y + area.height;
		
		const insideArea = insideAreaX && insideAreaY;

		if (insideArea)
		{
			this.touchedPos.x = 0;
			this.touchedPos.y = 0;

			return true;
		}

		return false;
	}

	/**
	 * Was Pressing
	 */
	wasPressing()
	{
		return this.touching;
	}
}

export default KeyHandler;