NovaLibrary is NovaStation's catalogue service for managing physical media collections and providing searchable information to both users and NovaStation assistants.

What items belong in the library?
>> Books, Games, Movies, TV Shows. I don't think we need to include hardware in THIS catalogue. If I ever have a workshop big enough I can have a secondary catalogue specifically for hardware, tools, etc.

What questions should the library answer?
>> Whether or not I own something; so the ability to perhaps query the catalogue? It should also answere WHERE something is

What actions should the library perform?
>> Add / Remove / Edit item
Search item
Filter item
Scan barcode
Import / Export .csv

What information should each item store?

{
	"novaId": "",
	"name": "",

	"classification": {
		"category": "",
		"format": ""
	},

	"contributors": [
		{
			"role": "",
			"name": ""
		}
	],

	"status": [""],

	"location": {
		"room": "",
		"shelf": "",
		"drawer": "",
		"row": ""
	},

	"identifiers": [
		{
			"type": "",
			"value": ""
		}
	],

	"history": {
		"acquired": "",
		"completed": ""
	},

	"metadata": {
		"created": "",
		"modified": ""
	}
}
	
status:
-------
Array

Allowed Values:
- owned
- wishlist
- ordered
- read
- played
- loaned