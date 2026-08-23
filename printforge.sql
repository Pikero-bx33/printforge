PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;
CREATE TABLE models (  
      id INTEGER PRIMARY KEY,  
      name TEXT NOT NULL,  
      description TEXT NOT NULL,  
      likes INTEGER NOT NULL DEFAULT 0,  
      image TEXT NOT NULL,  
      category TEXT NOT NULL,  
      dateAdded TEXT NOT NULL  
    );
INSERT INTO models VALUES(1,'Articulated Dragon','A detailed dragon model with movable joints and wings',1847,'/img/models/1.jpg','toys-games','2023-03-15T14:30:00Z');
INSERT INTO models VALUES(2,'Succulent Planter','Geometric planter perfect for small succulents',456,'/img/models/2.jpg','household','2023-06-22T09:15:00Z');
INSERT INTO models VALUES(3,'Cosplay Helmet','Sci-fi inspired helmet for costume making',1253,'/img/models/3.jpg','props-cosplay','2023-09-05T16:45:00Z');
INSERT INTO models VALUES(4,'Educational Solar System','Scale model of the solar system for classroom use',892,'/img/models/4.jpg','education','2023-11-30T11:20:00Z');
INSERT INTO models VALUES(5,'Abstract Sculpture','Modern art piece with flowing curves',345,'/img/models/5.jpg','art','2024-01-18T13:40:00Z');
INSERT INTO models VALUES(6,'Tool Holder','Customizable holder for workshop tools',567,'/img/models/6.jpg','tools','2024-03-07T10:25:00Z');
INSERT INTO models VALUES(7,'Fantasy Miniature','Detailed warrior miniature for tabletop gaming',1456,'/img/models/7.jpg','miniatures','2024-05-12T15:50:00Z');
INSERT INTO models VALUES(8,'Bracelet Maker','Tool for creating custom jewelry',234,'/img/models/8.jpg','fashion','2024-07-25T08:35:00Z');
INSERT INTO models VALUES(9,'Printer Upgrade Kit','Enhancement parts for 3D printer performance',1789,'/img/models/9.jpg','3d-printer','2024-09-14T12:15:00Z');
INSERT INTO models VALUES(10,'Garden Tool Set','Collection of tools for gardening enthusiasts',445,'/img/models/10.jpg','hobby-diy','2024-11-03T17:40:00Z');
INSERT INTO models VALUES(11,'Chess Set','Modern interpretation of classic chess pieces',1234,'/img/models/11.jpg','toys-games','2023-02-28T14:20:00Z');
INSERT INTO models VALUES(12,'Wall Organizer','Modular system for wall storage',678,'/img/models/12.jpg','household','2023-05-17T11:30:00Z');
INSERT INTO models VALUES(13,'Prop Sword','Fantasy sword for costume play',1567,'/img/models/13.jpg','props-cosplay','2023-08-09T16:05:00Z');
INSERT INTO models VALUES(14,'Molecular Model','Educational model of molecular structures',789,'/img/models/14.jpg','education','2023-10-22T09:45:00Z');
INSERT INTO models VALUES(15,'Geometric Wall Art','Decorative wall panels with geometric patterns',890,'/img/models/15.jpg','art','2024-01-05T15:25:00Z');
INSERT INTO models VALUES(16,'Screwdriver Set','Custom handles for precision screwdrivers',432,'/img/models/16.jpg','tools','2024-02-19T10:50:00Z');
INSERT INTO models VALUES(17,'Dragon Miniature','Detailed dragon for tabletop gaming',1678,'/img/models/17.jpg','miniatures','2024-04-30T13:15:00Z');
INSERT INTO models VALUES(18,'Earring Collection','Set of geometric earring designs',567,'/img/models/18.jpg','fashion','2024-06-14T08:40:00Z');
INSERT INTO models VALUES(19,'Cooling System','Enhanced cooling solution for 3D printers',1234,'/img/models/19.jpg','3d-printer','2024-08-27T12:55:00Z');
INSERT INTO models VALUES(20,'Birdhouse Kit','DIY birdhouse with modern design',789,'/img/models/20.jpg','hobby-diy','2024-10-11T17:20:00Z');
INSERT INTO models VALUES(21,'Robot Toy','Articulated robot with moving parts',1567,'/img/models/21.jpg','toys-games','2023-01-25T14:10:00Z');
INSERT INTO models VALUES(22,'Kitchen Organizer','Customizable drawer organization system',890,'/img/models/22.jpg','household','2023-04-08T11:35:00Z');
INSERT INTO models VALUES(23,'Mask Template','Base template for custom costume masks',1123,'/img/models/23.jpg','props-cosplay','2023-07-21T16:00:00Z');
INSERT INTO models VALUES(24,'DNA Model','Educational DNA double helix model',678,'/img/models/24.jpg','education','2023-09-30T09:25:00Z');
INSERT INTO models VALUES(25,'Modern Vase','Contemporary vase with unique patterns',445,'/img/models/25.jpg','art','2023-12-13T15:50:00Z');
INSERT INTO models VALUES(26,'Wrench Set','Custom sized wrench collection',987,'/img/models/26.jpg','tools','2024-02-26T10:15:00Z');
INSERT INTO models VALUES(27,'Castle Miniature','Detailed medieval castle for gaming',1789,'/img/models/27.jpg','miniatures','2024-04-09T13:40:00Z');
INSERT INTO models VALUES(28,'Pendant Design','Customizable pendant template',234,'/img/models/28.jpg','fashion','2024-06-22T08:05:00Z');
INSERT INTO models VALUES(29,'Extruder Upgrade','Enhanced extruder mechanism',1456,'/img/models/29.jpg','3d-printer','2024-08-05T12:30:00Z');
INSERT INTO models VALUES(30,'Plant Stand','Modern stand for indoor plants',567,'/img/models/30.jpg','hobby-diy','2024-10-18T17:55:00Z');
INSERT INTO models VALUES(31,'Puzzle Cube','Complex mechanical puzzle toy',1234,'/img/models/31.jpg','toys-games','2023-01-12T14:00:00Z');
INSERT INTO models VALUES(32,'Bathroom Caddy','Shower organization solution',678,'/img/models/32.jpg','household','2023-03-25T11:25:00Z');
INSERT INTO models VALUES(33,'Armor Piece','Detailed costume armor segment',1567,'/img/models/33.jpg','props-cosplay','2023-06-08T16:50:00Z');
INSERT INTO models VALUES(34,'Atom Model','Interactive atomic structure model',789,'/img/models/34.jpg','education','2023-08-21T09:15:00Z');
INSERT INTO models VALUES(35,'Wall Sculpture','Abstract wall mounted artwork',890,'/img/models/35.jpg','art','2023-11-04T15:40:00Z');
INSERT INTO models VALUES(36,'Measuring Tool','Precise measurement device',432,'/img/models/36.jpg','tools','2024-01-17T10:05:00Z');
INSERT INTO models VALUES(37,'Fantasy Tree','Detailed tree for miniature landscapes',1678,'/img/models/37.jpg','miniatures','2024-03-30T13:30:00Z');
INSERT INTO models VALUES(38,'Ring Collection','Customizable ring designs',567,'/img/models/38.jpg','fashion','2024-06-12T08:55:00Z');
INSERT INTO models VALUES(39,'Print Fan','Optimized cooling fan design',1234,'/img/models/39.jpg','3d-printer','2024-08-25T12:20:00Z');
INSERT INTO models VALUES(40,'Tool Rack','Wall-mounted tool organization system',789,'/img/models/40.jpg','hobby-diy','2024-11-08T17:45:00Z');
INSERT INTO models VALUES(41,'Action Figure','Poseable character figure',1567,'/img/models/41.jpg','toys-games','2023-02-01T14:35:00Z');
INSERT INTO models VALUES(42,'Cable Manager','Desk cable organization solution',890,'/img/models/42.jpg','household','2023-04-14T11:00:00Z');
INSERT INTO models VALUES(43,'Prop Shield','Fantasy shield for costumes',1123,'/img/models/43.jpg','props-cosplay','2023-07-27T16:25:00Z');
INSERT INTO models VALUES(44,'Cell Model','Detailed biological cell model',678,'/img/models/44.jpg','education','2023-10-10T09:50:00Z');
INSERT INTO models VALUES(45,'Art Lamp','Decorative lamp with unique design',445,'/img/models/45.jpg','art','2023-12-23T15:15:00Z');
INSERT INTO models VALUES(46,'Precision Tool','Fine detail work tool',987,'/img/models/46.jpg','tools','2024-03-07T10:40:00Z');
INSERT INTO models VALUES(47,'Terrain Piece','Detailed landscape for gaming',1789,'/img/models/47.jpg','miniatures','2024-05-20T14:05:00Z');
INSERT INTO models VALUES(48,'Fashion Accessory','Modern accessory design',234,'/img/models/48.jpg','fashion','2024-07-03T08:30:00Z');
INSERT INTO models VALUES(49,'Printer Stand','Stabilizing platform for 3D printers',1456,'/img/models/49.jpg','3d-printer','2024-09-16T12:55:00Z');
INSERT INTO models VALUES(50,'Planter Box','Modular garden planter system',567,'/img/models/50.jpg','hobby-diy','2024-11-29T17:20:00Z');
INSERT INTO models VALUES(51,'Building Blocks','Compatible construction toy set',1234,'/img/models/51.jpg','toys-games','2023-01-15T14:45:00Z');
INSERT INTO models VALUES(52,'Shelf System','Customizable shelving solution',678,'/img/models/52.jpg','household','2023-03-28T11:10:00Z');
CREATE TABLE categories (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL
    );
INSERT INTO categories VALUES('3d-printer','3D Printer');
INSERT INTO categories VALUES('art','Art');
INSERT INTO categories VALUES('education','Education');
INSERT INTO categories VALUES('fashion','Fashion');
INSERT INTO categories VALUES('hobby-diy','Hobby & DIY');
INSERT INTO categories VALUES('household','Household');
INSERT INTO categories VALUES('miniatures','Miniatures');
INSERT INTO categories VALUES('props-cosplay','Props & Cosplay');
INSERT INTO categories VALUES('tools','Tools');
INSERT INTO categories VALUES('toys-games','Toys & Games');
COMMIT;
