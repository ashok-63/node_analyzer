CREATE DATABASE  IF NOT EXISTS `syslogfortigate` /*!40100 DEFAULT CHARACTER SET utf8mb3 */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `syslogfortigate`;
-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: srv12.computerkolkata.com    Database: syslogfortigate
-- ------------------------------------------------------
-- Server version	8.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `dept_group_name`
--

DROP TABLE IF EXISTS `dept_group_name`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dept_group_name` (
  `dept_id` int NOT NULL AUTO_INCREMENT,
  `dpt_name` varchar(100) NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(100) DEFAULT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updated_by` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`dept_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dept_group_name`
--

LOCK TABLES `dept_group_name` WRITE;
/*!40000 ALTER TABLE `dept_group_name` DISABLE KEYS */;
INSERT INTO `dept_group_name` VALUES (1,'Web','2025-08-04 11:17:40',NULL,'2025-08-04 11:17:40',NULL),(2,'nodeJs','2025-08-05 16:58:54',NULL,'2025-08-05 16:58:54',NULL),(3,'admin','2025-08-07 14:17:50',NULL,'2025-08-07 14:17:50',NULL),(4,'dept1','2025-08-07 18:42:59',NULL,'2025-08-07 18:42:59',NULL);
/*!40000 ALTER TABLE `dept_group_name` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fav_query`
--

DROP TABLE IF EXISTS `fav_query`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fav_query` (
  `id` int NOT NULL AUTO_INCREMENT,
  `query_name` varchar(45) DEFAULT NULL,
  `corpId` varchar(45) DEFAULT NULL,
  `department` varchar(45) DEFAULT NULL,
  `query` varchar(555) DEFAULT NULL,
  `indate` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fav_query`
--

LOCK TABLES `fav_query` WRITE;
/*!40000 ALTER TABLE `fav_query` DISABLE KEYS */;
INSERT INTO `fav_query` VALUES (2,'eweew',NULL,'AppCon','appcat, apprisk','2025-08-18 14:47:34');
/*!40000 ALTER TABLE `fav_query` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fortig_categories`
--

DROP TABLE IF EXISTS `fortig_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fortig_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cat_id` int NOT NULL,
  `cat_name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`),
  UNIQUE KEY `cat_id_UNIQUE` (`cat_id`)
) ENGINE=InnoDB AUTO_INCREMENT=96 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fortig_categories`
--

LOCK TABLES `fortig_categories` WRITE;
/*!40000 ALTER TABLE `fortig_categories` DISABLE KEYS */;
INSERT INTO `fortig_categories` VALUES (1,1,'Drug Abuse'),(2,2,'Alternative Beliefs'),(3,3,'Hacking'),(4,4,'Illegal or Unethical'),(5,5,'Discrimination'),(6,6,'Explicit Violence'),(7,7,'Abortion'),(8,8,'Other Adult Materials'),(9,9,'Advocacy Organizations'),(10,11,'Gambling'),(11,12,'Extremist Groups'),(12,13,'Nudity and Risque'),(13,14,'Pornography'),(14,15,'Dating'),(15,16,'Weapons (Sales)'),(16,17,'Advertising'),(17,18,'Brokerage and Trading'),(18,19,'Freeware and Software Downloads'),(19,20,'Games'),(20,23,'Web-based Email'),(21,24,'File Sharing and Storage'),(22,25,'Streaming Media and Download'),(23,26,'Malicious Websites'),(24,28,'Entertainment'),(25,29,'Arts and Culture'),(26,30,'Education'),(27,31,'Finance and Banking'),(28,33,'Health and Wellness'),(29,34,'Job Search'),(30,35,'Medicine'),(31,36,'News and Media'),(32,37,'Social Networking'),(33,38,'Political Organizations'),(34,39,'Reference'),(35,40,'Global Religion'),(36,41,'Search Engines and Portals'),(37,42,'Shopping'),(38,43,'General Organizations'),(39,44,'Society and Lifestyles'),(40,46,'Sports'),(41,47,'Travel'),(42,48,'Personal Vehicles'),(43,50,'Information and Computer Security'),(44,51,'Government and Legal Organizations'),(45,52,'Information Technology'),(46,53,'Armed Forces'),(47,54,'Dynamic Content'),(48,55,'Meaningless Content'),(49,56,'Web Hosting'),(50,57,'Marijuana'),(51,58,'Folklore'),(52,59,'Proxy Avoidance'),(53,61,'Phishing'),(54,62,'Plagiarism'),(55,63,'Sex Education'),(56,64,'Alcohol'),(57,65,'Tobacco'),(58,66,'Lingerie and Swimsuit'),(59,67,'Sports Hunting and War Games'),(60,68,'Web Chat'),(61,69,'Instant Messaging'),(62,70,'Newsgroups and Message Boards'),(63,71,'Digital Postcards'),(64,72,'Peer-to-peer File Sharing'),(65,75,'Internet Radio and TV'),(66,76,'Internet Telephony'),(67,77,'Child Education'),(68,78,'Real Estate'),(69,79,'Restaurant and Dining'),(70,80,'Personal Websites and Blogs'),(71,81,'Secure Websites'),(72,82,'Content Servers'),(73,83,'Child Abuse'),(74,84,'Web-based Applications'),(75,85,'Domain Parking'),(76,86,'Spam URLs'),(77,87,'Personal Privacy'),(78,88,'Dynamic DNS'),(79,89,'Auction'),(80,90,'Newly Observed Domain'),(81,91,'Newly Registered Domain'),(82,92,'Charitable Organizations'),(83,93,'Remote Access'),(84,94,'Web Analytics'),(85,95,'Online Meeting'),(86,96,'Terrorism'),(87,97,'URL Shortening'),(88,98,'Crypto Mining'),(89,99,'Potentially Unwanted Program'),(90,100,'Artificial Intelligence Technology'),(91,101,'Cryptocurrency'),(92,0,'Unrated'),(93,255,'Unknown'),(94,140,'custom1'),(95,141,'custom2');
/*!40000 ALTER TABLE `fortig_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ip_info`
--

DROP TABLE IF EXISTS `ip_info`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ip_info` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `IP` varchar(45) DEFAULT NULL,
  `Name` varchar(255) DEFAULT NULL,
  `MAC_Address` varchar(50) DEFAULT NULL,
  `Manufacture` varchar(255) DEFAULT NULL,
  `Port_445` varchar(255) DEFAULT NULL,
  `Port_3389` varchar(20) DEFAULT NULL,
  `Port` varchar(20) DEFAULT NULL,
  `OS_Name` varchar(255) DEFAULT NULL,
  `Status` varchar(100) DEFAULT NULL,
  `EPS_Agent` varchar(100) DEFAULT NULL,
  `NP_Details` varchar(25) DEFAULT NULL,
  `Comments` varchar(255) DEFAULT NULL,
  `Install_Time` datetime DEFAULT NULL,
  `Other_IPs` varchar(255) DEFAULT NULL,
  `CorpID` varchar(15) DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `dept_id` int DEFAULT NULL,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `IP_UNIQUE` (`IP`),
  KEY `idx_ip` (`IP`),
  KEY `fk_department` (`dept_id`),
  CONSTRAINT `fk_department` FOREIGN KEY (`dept_id`) REFERENCES `dept_group_name` (`dept_id`)
) ENGINE=InnoDB AUTO_INCREMENT=164 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ip_info`
--

LOCK TABLES `ip_info` WRITE;
/*!40000 ALTER TABLE `ip_info` DISABLE KEYS */;
INSERT INTO `ip_info` VALUES (1,'192.168.13.23','','1C:1B:0D:50:FF:6B','Giga-Byte Technology Co. Ltd.','192.168.13.23|192.168.13.23|192.168.13.23|192.168.28.23|192.168.30.23|192.168.98.23|192.168.95.23|192.168.70.23|192.168.50.23|192.168.100.23|192.168.15.23','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(2,'192.168.100.100','Jira-Server','2C:F0:5D:9B:0A:59','Micro-Star INTL CO.  LTD.','192.168.100.100','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',2),(3,'192.168.50.137','','04:7C:16:76:3B:F6','Micro-Star INTL CO.  LTD.','192.168.50.137|192.168.30.137|192.168.70.137|192.168.100.137|192.168.15.137','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(4,'192.168.70.26','','04:7C:16:73:A3:B0','Micro-Star INTL CO.  LTD.','192.168.70.26|192.168.15.26|192.168.100.26','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(5,'192.168.100.60','MFC-AkshayM','D8:43:AE:61:FE:0D','Unknown','192.168.100.60','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',2),(6,'192.168.98.171','','14:B3:1F:20:0B:21','Dell Inc.','192.168.98.171|192.168.28.171|192.168.20.171|192.168.95.171|192.168.13.171|192.168.148.171|192.168.30.171|192.168.70.171|192.168.100.171|192.168.15.171','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(7,'192.168.14.155','MFC-SachinP','D8:43:AE:A0:E1:5F','Unknown','192.168.14.155|192.168.100.155|192.168.15.155|192.168.14.255|192.168.15.255|192.168.100.255','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'2025/04/30 17:19:03 - Installation Failed! Error: -1','PUN-N5281','2025-08-07 05:27:28',2),(8,'192.168.20.202','','94:FF:3C:5A:A9:0A','Fortinet  Inc.','192.168.20.202|192.168.98.202|192.168.28.202|192.168.50.202|192.168.148.202|192.168.95.202|192.168.30.202|192.168.100.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(9,'192.168.13.202','','94:FF:3C:5A:A9:08','Fortinet  Inc.','192.168.13.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(10,'192.168.100.153','DESKTOP-KPEAD7L','34:5A:60:A7:09:75','Unknown','192.168.100.153|192.168.15.153','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',1),(11,'192.168.15.149','','D8:43:AE:95:8C:D1','Unknown','192.168.15.149','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(12,'192.168.15.156','','34:5A:60:A7:09:74','Unknown','192.168.15.156','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(13,'192.168.50.233','','04:7C:16:3E:E0:28','Micro-Star INTL CO.  LTD.','192.168.50.233|192.168.98.233|192.168.15.233|192.168.100.233','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(14,'192.168.14.195','YG','04:7C:16:B4:47:02','Micro-Star INTL CO.  LTD.','192.168.14.195|192.168.70.195|192.168.15.195|192.168.100.195','OFF','OFF',NULL,NULL,'Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',2),(15,'192.168.28.251','','E0:D5:5E:02:BB:AA','Giga-Byte Technology Co. Ltd.','192.168.28.251|192.168.50.251|192.168.98.251|192.168.16.251|192.168.30.251|192.168.70.251|192.168.14.251|192.168.15.251|192.168.100.251','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(16,'192.168.15.162','','00:0C:29:20:F3:38','VMware  Inc.','192.168.15.162','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(17,'192.168.70.250','','D8:43:AE:5D:BF:E2','Unknown','192.168.70.250|192.168.15.250|192.168.100.250','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(18,'192.168.148.41','','3C:7C:3F:BC:2B:EC','ASUSTek COMPUTER INC.','192.168.148.41|192.168.95.41|192.168.14.41','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(19,'192.168.95.155','','54:04:A6:A2:CF:A4','ASUSTek COMPUTER INC.','192.168.95.155|192.168.50.187|192.168.13.187|192.168.95.187|192.168.30.187|192.168.16.187|192.168.70.187|192.168.15.187|192.168.100.187','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(20,'192.168.16.116','','04:7C:16:3E:DF:B2','Micro-Star INTL CO.  LTD.','192.168.16.116|192.168.14.116|192.168.15.116','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(21,'192.168.50.130','','04:7C:16:73:A3:B5','Micro-Star INTL CO.  LTD.','192.168.50.130|192.168.16.130|192.168.14.130|192.168.70.130|192.168.100.130','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(22,'192.168.16.28','','D8:BB:C1:E0:A1:F8','Micro-Star INTL CO.  LTD.','192.168.16.28|192.168.70.28|192.168.100.28','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(23,'192.168.30.32','','50:EB:F6:2B:9B:33','ASUSTek COMPUTER INC.','192.168.30.32|192.168.70.32|192.168.100.32|192.168.15.32','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-07 05:27:28',NULL),(24,'192.168.100.26','Mfc-ganeshmundlik','04:7C:16:73:A3:B0','Micro-Star INTL CO.  LTD.','192.168.100.26|192.168.70.26|192.168.15.26','ON','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(27,'192.168.15.3','PDC','04:7C:16:76:3C:EF','Micro-Star INTL CO.  LTD.','192.168.15.3|192.168.30.3|192.168.100.3','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(28,'192.168.50.34','','48:0F:CF:5E:59:5D','Hewlett Packard','192.168.50.34','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(29,'192.168.13.39','','D8:43:AE:5D:C0:2A','Unknown','192.168.13.39','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(30,'192.168.28.34','','2C:44:FD:15:4A:CF','Hewlett Packard','192.168.28.34','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(31,'192.168.15.40','','B4:B6:86:80:6E:B7','Hewlett Packard','192.168.15.40|192.168.15.60','ON','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(32,'192.168.15.39','','38:60:77:13:91:69','Pegatron Corporation','192.168.15.39','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(33,'192.168.15.16','','04:7C:16:73:A3:A8','Micro-Star INTL CO.  LTD.','192.168.15.16','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(35,'192.168.100.42','','D8:BB:C1:E0:A1:CF','Micro-Star INTL CO.  LTD.','192.168.100.42|192.168.15.42','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(36,'192.168.100.23','SA-AshokS','1C:1B:0D:50:FF:6B','Giga-Byte Technology Co. Ltd.','192.168.100.23|192.168.13.23|192.168.30.23|192.168.98.23|192.168.50.23|192.168.28.23|192.168.70.23|192.168.95.23|192.168.15.23','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(37,'192.168.100.9','DESKTOP-QGIRKIP','34:5A:60:AA:1A:7F','Unknown','192.168.100.9','ON','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(38,'192.168.30.43','','04:7C:16:3E:DF:B6','Micro-Star INTL CO.  LTD.','192.168.30.43|192.168.50.43|192.168.100.43|192.168.16.43|192.168.15.43','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(39,'192.168.100.13','Confluence-pc','2C:F0:5D:87:F0:29','Micro-Star INTL CO.  LTD.','192.168.100.13','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(40,'192.168.100.30','','04:7C:16:B4:47:07','Micro-Star INTL CO.  LTD.','192.168.100.30|192.168.20.30','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(41,'192.168.16.24','','1C:1B:0D:50:FF:2E','Giga-Byte Technology Co. Ltd.','192.168.16.24|192.168.13.24|192.168.100.24|192.168.50.24|192.168.30.24|192.168.98.24|192.168.70.24|192.168.20.24|192.168.28.24|192.168.15.24|192.168.95.24','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(42,'192.168.13.45','','04:7C:16:0C:A3:C0','Micro-Star INTL CO.  LTD.','192.168.13.45|192.168.14.45','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(43,'192.168.95.11','','06:42:01:20:50:0B','Unknown','192.168.95.11','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(44,'192.168.30.47','','FC:AA:14:F2:F0:5E','Giga-Byte Technology Co. Ltd.','192.168.30.47','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(45,'192.168.148.49','','04:7C:16:76:3B:FD','Micro-Star INTL CO.  LTD.','192.168.148.49','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(46,'192.168.30.50','','A0:B3:CC:FF:E7:4B','Hewlett Packard','192.168.30.50','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(47,'192.168.100.50','','06:42:01:20:50:03','Unknown','192.168.100.50','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(48,'192.168.100.51','Kapil-vm','00:0C:29:A0:C6:D3','VMware  Inc.','192.168.100.51','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(49,'192.168.13.51','','00:0C:29:C8:49:D7','VMware  Inc.','192.168.13.51','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(50,'192.168.30.52','','14:B3:1F:20:03:3E','Dell Inc.','192.168.30.52','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(51,'192.168.148.60','','04:7C:16:3E:E0:2E','Micro-Star INTL CO.  LTD.','192.168.148.60|192.168.95.60','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(52,'192.168.100.53','','04:42:1A:28:DE:AF','ASUSTek COMPUTER INC.','192.168.100.53|192.168.70.53','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(53,'192.168.100.54','100-54_BKP_SER','1C:1B:0D:77:61:FE','Giga-Byte Technology Co. Ltd.','192.168.100.54|192.168.50.54','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(54,'192.168.148.55','','48:48:03:81:55:02','Unknown','192.168.148.55','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(55,'192.168.50.56','','04:7C:16:76:3B:ED','Micro-Star INTL CO.  LTD.','192.168.50.56|192.168.100.56|192.168.16.56|192.168.70.56|192.168.15.56','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(56,'192.168.100.58','PremrajA','D8:BB:C1:E0:A1:F7','Micro-Star INTL CO.  LTD.','192.168.100.58|192.168.15.58','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(58,'192.168.16.60','','34:5A:60:A7:09:75','Unknown','192.168.16.60|192.168.100.153|192.168.15.153','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(59,'192.168.20.51','','D8:43:AE:67:F8:49','Unknown','192.168.20.51','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(60,'192.168.30.69','','50:EB:F6:9C:66:1D','ASUSTek COMPUTER INC.','192.168.30.69|192.168.15.69','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(61,'192.168.50.70','','04:7C:16:13:16:90','Micro-Star INTL CO.  LTD.','192.168.50.70|192.168.98.70|192.168.100.70|192.168.14.70|192.168.70.71|192.168.15.70','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(62,'192.168.30.76','','A0:8C:FD:F0:A5:33','Hewlett Packard','192.168.30.76','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(63,'192.168.30.78','','00:23:24:C0:FD:19','G-Pro Computer','192.168.30.78','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(64,'192.168.100.77','','04:7C:16:71:60:6E','Micro-Star INTL CO.  LTD.','192.168.100.77|192.168.15.77','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(65,'192.168.100.79','Siddhesh','3C:7C:3F:BC:2B:58','ASUSTek COMPUTER INC.','192.168.100.79','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(66,'192.168.70.70','','DC:4A:3E:92:69:52','Hewlett Packard','192.168.70.70','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(67,'192.168.15.61','','DC:4A:3E:8F:4C:D6','Hewlett Packard','192.168.15.61','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(68,'192.168.15.79','','FC:3F:DB:0A:2D:E5','Hewlett Packard','192.168.15.79','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(69,'192.168.148.81','','48:48:02:C1:59:6B','Unknown','192.168.148.81','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(70,'192.168.148.85','','48:48:04:01:21:20','Unknown','192.168.148.85','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(71,'192.168.148.86','','48:48:06:C3:35:61','Unknown','192.168.148.86','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(72,'192.168.148.92','','06:42:01:20:51:71','Unknown','192.168.148.92','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(73,'192.168.148.94','','48:48:05:42:E3:C6','Unknown','192.168.148.94','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(74,'192.168.30.95','','04:7C:16:B4:46:C3','Micro-Star INTL CO.  LTD.','192.168.30.95|192.168.100.95|192.168.16.95','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(75,'192.168.148.97','','D8:9E:F3:81:E2:FE','Dell Inc.','192.168.148.97','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(76,'192.168.100.98','','AC:16:2D:0B:79:2C','Hewlett Packard','192.168.100.98|192.168.15.98','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(78,'192.168.15.93','','E0:D5:5E:3E:30:4F','Giga-Byte Technology Co. Ltd.','192.168.15.93|192.168.30.193','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(79,'192.168.13.120','','2C:F0:5D:87:EE:C0','Micro-Star INTL CO.  LTD.','192.168.13.120|192.168.16.120|192.168.100.120|192.168.15.120','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(80,'192.168.28.102','','A0:48:1C:79:06:0A','Hewlett Packard','192.168.28.102','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(81,'192.168.70.103','','E0:D5:5E:02:BC:B1','Giga-Byte Technology Co. Ltd.','192.168.70.103','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(82,'192.168.14.105','','C4:34:6B:72:D2:F6','Hewlett Packard','192.168.14.105|192.168.100.105|192.168.15.105','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(83,'192.168.20.108','','04:7C:16:6D:8F:47','Micro-Star INTL CO.  LTD.','192.168.20.108|192.168.100.108','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(84,'192.168.100.107','','D8:43:AE:A0:E1:65','Unknown','192.168.100.107','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(85,'192.168.14.112','DESKTOP-TH9L2L1','C8:7F:54:CF:4D:D4','ASUSTek COMPUTER INC.','192.168.14.112|192.168.100.112|192.168.15.112','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(86,'192.168.70.113','','14:B3:1F:22:A0:9B','Dell Inc.','192.168.70.113','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(87,'192.168.70.115','','E0:69:95:35:B9:71','Pegatron Corporation','192.168.70.115','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(88,'192.168.15.114','','04:7C:16:73:A3:AA','Micro-Star INTL CO.  LTD.','192.168.15.114','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(89,'192.168.14.116','','04:7C:16:3E:DF:B2','Micro-Star INTL CO.  LTD.','192.168.14.116|192.168.16.116|192.168.15.116','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(90,'192.168.100.117','WIN-DKUJ4FQA78S','D8:43:AE:68:13:12','Unknown','192.168.100.117','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(91,'192.168.100.118','balu','04:7C:16:B4:46:FE','Micro-Star INTL CO.  LTD.','192.168.100.118','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(92,'192.168.15.108','','C8:7F:54:CF:4D:8B','ASUSTek COMPUTER INC.','192.168.15.108','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(93,'192.168.15.113','','6C:4B:90:5C:F6:82','Unknown','192.168.15.113','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(94,'192.168.15.115','','D8:BB:C1:A2:15:47','Micro-Star INTL CO.  LTD.','192.168.15.115','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(95,'192.168.13.121','','F0:2F:74:1C:DA:64','ASUSTek COMPUTER INC.','192.168.13.121|192.168.16.121','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(97,'192.168.15.119','','04:7C:16:3E:F1:A3','Micro-Star INTL CO.  LTD.','192.168.15.119','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(98,'192.168.30.132','','00:E0:4C:08:AF:83','Realtek Semiconductor Corp.','192.168.30.132|192.168.16.132|192.168.15.132','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(99,'192.168.30.133','','F0:92:1C:ED:64:53','Hewlett Packard','192.168.30.133|192.168.16.133','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(100,'192.168.100.126','','04:7C:16:76:3C:BE','Micro-Star INTL CO.  LTD.','192.168.100.126|192.168.15.126','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(102,'192.168.28.122','','00:0C:29:62:92:5D','VMware  Inc.','192.168.28.122','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(103,'192.168.100.124','','04:7C:16:0C:83:C5','Micro-Star INTL CO.  LTD.','192.168.100.124|192.168.14.124|192.168.15.124','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(104,'192.168.100.127','Mfc-Sanjog-testpc','4C:CC:6A:EB:DE:A8','Micro-Star INTL CO.  LTD.','192.168.100.127|192.168.14.127|192.168.15.127|192.168.70.127','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(105,'192.168.148.150','','FC:3F:DB:BD:0A:AC','Hewlett Packard','192.168.148.150','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(106,'192.168.100.139','MFC-SURAJP','D8:43:AE:A0:E1:68','Unknown','192.168.100.139|192.168.14.139|192.168.15.139','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(107,'192.168.70.132','','04:7C:16:76:3B:F5','Micro-Star INTL CO.  LTD.','192.168.70.132','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(108,'192.168.30.148','','00:0C:29:3C:0E:A5','VMware  Inc.','192.168.30.148','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(109,'192.168.30.160','','2C:41:38:89:95:C6','Hewlett Packard','192.168.30.160','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(110,'192.168.16.143','','C8:7F:54:CF:4D:A3','ASUSTek COMPUTER INC.','192.168.16.143|192.168.15.143','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(111,'192.168.100.148','WEB_RushikeshBibe','D8:43:AE:6F:5A:0F','Unknown','192.168.100.148','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(112,'192.168.100.149','','04:7C:16:3E:DF:BB','Micro-Star INTL CO.  LTD.','192.168.100.149','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(113,'192.168.100.151','SIDDHESH-2','04:7C:16:73:A3:AF','Micro-Star INTL CO.  LTD.','192.168.100.151','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(114,'192.168.100.154','MFC-AshitoshG','04:7C:16:13:16:76','Micro-Star INTL CO.  LTD.','192.168.100.154|192.168.16.154|192.168.15.154','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(115,'192.168.100.155','MFC-SachinP','D8:43:AE:A0:E1:5F','Unknown','192.168.100.155|192.168.14.155|192.168.15.155|192.168.14.255|192.168.100.255|192.168.15.255','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(118,'192.168.15.159','','94:DE:80:80:35:BC','Giga-Byte Technology Co. Ltd.','192.168.15.159','OFF','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(119,'192.168.100.157','MFC-RUPESHS','04:7C:16:3E:D9:74','Micro-Star INTL CO.  LTD.','192.168.100.157|192.168.70.157|192.168.15.157','ON','ON',NULL,'Windows 10 Pro 26100','Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(120,'192.168.70.144','','1C:1B:0D:50:FF:5D','Giga-Byte Technology Co. Ltd.','192.168.70.144|192.168.15.144|192.168.14.144','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(122,'192.168.13.162','','A4:77:F3:05:CD:B4','Apple  Inc.','192.168.13.162','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(123,'192.168.13.165','','D8:43:AE:5D:C0:0C','Unknown','192.168.13.165|192.168.100.165','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(124,'192.168.30.171','','14:B3:1F:20:0B:21','Dell Inc.','192.168.30.171|192.168.13.171|192.168.98.171|192.168.148.171|192.168.95.171|192.168.20.171|192.168.100.171|192.168.15.171|192.168.28.171|192.168.70.171','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(125,'192.168.16.167','','D8:43:AE:A0:E1:5B','Unknown','192.168.16.167|192.168.15.167|192.168.28.167|192.168.100.167|192.168.14.167','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(126,'192.168.16.178','','C8:7F:54:CF:4D:A6','ASUSTek COMPUTER INC.','192.168.16.178|192.168.70.178|192.168.100.178|192.168.15.178','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(127,'192.168.100.177','Solarwind','38:60:77:BE:03:84','Pegatron Corporation','192.168.100.177','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(128,'192.168.50.194','','2C:F0:5D:87:F3:EC','Micro-Star INTL CO.  LTD.','192.168.50.194|192.168.100.194|192.168.70.194|192.168.15.194','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(129,'192.168.50.181','','00:15:5D:32:35:02','Microsoft Corporation','192.168.50.181|192.168.70.181','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(130,'192.168.15.190','','2C:F0:5D:87:EE:B3','Micro-Star INTL CO.  LTD.','192.168.15.190','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(131,'192.168.148.198','','B8:85:84:A4:69:76','Dell Inc.','192.168.148.198|192.168.100.198|192.168.15.198','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(132,'192.168.15.181','','1C:1B:0D:54:42:B5','Giga-Byte Technology Co. Ltd.','192.168.15.181','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(133,'192.168.15.186','','34:5A:60:AA:1B:BC','Unknown','192.168.15.186','ON','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(134,'192.168.15.193','','00:0C:29:59:E5:19','VMware  Inc.','192.168.15.193','ON','ON',NULL,'Windows 10 Pro 19045','Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(135,'192.168.100.195','YG','04:7C:16:B4:47:02','Micro-Star INTL CO.  LTD.','192.168.100.195|192.168.15.195|192.168.70.195','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(136,'192.168.15.197','','04:7C:16:0C:7F:C0','Micro-Star INTL CO.  LTD.','192.168.15.197','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(137,'192.168.100.200','','04:7C:16:76:3C:A3','Micro-Star INTL CO.  LTD.','192.168.100.200','OFF','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(138,'192.168.148.202','','94:FF:3C:5A:A9:0A','Fortinet  Inc.','192.168.148.202|192.168.50.202|192.168.30.202|192.168.98.202|192.168.28.202|192.168.20.202|192.168.100.202|192.168.95.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(140,'192.168.14.201','Autosvn','E0:D5:5E:0C:77:A0','Giga-Byte Technology Co. Ltd.','192.168.14.201|192.168.100.201','OFF','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(141,'192.168.13.210','','E8:39:35:52:98:21','Hewlett Packard','192.168.13.210','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(142,'192.168.148.211','','48:48:08:C1:65:D1','Unknown','192.168.148.211','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(143,'192.168.13.220','','04:7C:16:0C:83:C6','Micro-Star INTL CO.  LTD.','192.168.13.220|192.168.14.220','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(144,'192.168.150.202','','94:FF:3C:5A:A9:0B','Fortinet  Inc.','192.168.150.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(145,'192.168.70.202','','94:FF:3C:5A:A9:0E','Fortinet  Inc.','192.168.70.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(146,'192.168.100.212','','24:2F:D0:F4:90:43','Unknown','192.168.100.212','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(147,'192.168.100.208','','1C:1B:0D:50:FF:69','Giga-Byte Technology Co. Ltd.','192.168.100.208','ON','ON',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(148,'192.168.100.218','Moin-PC','00:50:56:8D:B8:5E','VMware  Inc.','192.168.100.218|192.168.95.218','ON','ON',NULL,'Windows 7 Professional 7601 Service Pack 1','Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(149,'192.168.15.202','','94:FF:3C:5A:A9:0D','Fortinet  Inc.','192.168.15.202','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(150,'192.168.30.228','','40:A8:F0:4F:8B:4D','Hewlett Packard','192.168.30.228','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(151,'192.168.98.228','','50:9A:4C:4B:3D:04','Dell Inc.','192.168.98.228|192.168.100.228','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(153,'192.168.30.235','','94:DE:80:8B:4E:4C','Giga-Byte Technology Co. Ltd.','192.168.30.235','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(154,'192.168.70.234','','00:0C:29:6C:A7:A9','VMware  Inc.','192.168.70.234|192.168.100.234','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(155,'192.168.100.227','','50:91:E3:95:83:F6','Unknown','192.168.100.227','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(156,'192.168.98.251','','E0:D5:5E:02:BB:AA','Giga-Byte Technology Co. Ltd.','192.168.98.251|192.168.70.251|192.168.50.251|192.168.30.251|192.168.14.251|192.168.16.251|192.168.28.251|192.168.100.251|192.168.15.251','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(157,'192.168.15.238','','D8:BB:C1:A2:15:32','Micro-Star INTL CO.  LTD.','192.168.15.238','ON','OFF',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(158,'192.168.70.246','','2C:41:38:8C:C0:3E','Hewlett Packard','192.168.70.246|192.168.100.246','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(160,'192.168.150.247','','04:7C:16:76:3B:E6','Micro-Star INTL CO.  LTD.','192.168.150.247','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(161,'192.168.100.249','MFC_LAXMIKANT','D8:BB:C1:E0:A1:F5','Micro-Star INTL CO.  LTD.','192.168.100.249','ON','ON',NULL,NULL,'Protected','ON',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(162,'192.168.100.253','','00:0C:29:FB:AF:D9','VMware  Inc.','192.168.100.253','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL),(163,'192.168.100.254','','34:5A:60:A7:09:6E','Unknown','192.168.100.254','OFF','OFF',NULL,NULL,'Not Protected','OFF',NULL,NULL,'','PUN-N5281','2025-08-13 06:23:58',NULL);
/*!40000 ALTER TABLE `ip_info` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `policydetails`
--

DROP TABLE IF EXISTS `policydetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `policydetails` (
  `id` int NOT NULL AUTO_INCREMENT,
  `domain` varchar(255) DEFAULT NULL,
  `policy` varchar(255) DEFAULT NULL,
  `reason` text,
  `type` varchar(50) DEFAULT NULL,
  `src_ip` varchar(45) DEFAULT NULL,
  `computer_name` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `created_by` int DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `corp_id` varchar(13) DEFAULT NULL,
  `action` enum('allow','block') DEFAULT NULL,
  `status` varchar(45) DEFAULT NULL,
  `description` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `policydetails_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `policydetails`
--

LOCK TABLES `policydetails` WRITE;
/*!40000 ALTER TABLE `policydetails` DISABLE KEYS */;
INSERT INTO `policydetails` VALUES (1,'dns.google','Web Whatapp for admin Dept','testing','Wildcard','192.168.98.228','','2025-08-18 17:57:32',5,'2025-08-18 17:57:32',' ','block','true','Poloicy Applies Succesfully');
/*!40000 ALTER TABLE `policydetails` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(45) DEFAULT NULL,
  `email` varchar(60) DEFAULT NULL,
  `salt` varchar(255) DEFAULT NULL,
  `hash` varchar(255) DEFAULT NULL,
  `corpID` varchar(45) DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT NULL,
  `created_By` varchar(45) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_by` varchar(45) DEFAULT NULL,
  `Updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `corpID` (`corpID`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (4,'AbhishekS','abhisheksahu@npav.net','69ce48ee90495d162a258e2cef4926b174f054f69e154108ab1d90fc95dd2e4e','d60155210f24fd5f717c86587af5b3f472820622f838be074d10fd7d727baa73d800a32d700a4ada702f5f7b14ccde6e9ef3b957d6a6f7ecf68692ff23901318','PUN-N8052',1,NULL,'2025-07-21 18:06:25',NULL,NULL),(5,'admin','admin@npav.net','43eae66a24dbc3def495852bf4b3264e86fb3aded6e82d0bc56df9d81afc535f','16c5788dfdb1b07c5e74d7a620bb865f11588b56a138dec1262f9eb405fc1e8b15a67b5f0f77f6fa74ec90a1bd4d65c0f413acee3f17ccc3b54063cc375843f1',' ',1,NULL,'2025-08-12 11:56:37',NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `web_filter_entries`
--

DROP TABLE IF EXISTS `web_filter_entries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `web_filter_entries` (
  `id` int NOT NULL AUTO_INCREMENT,
  `policy_id` int DEFAULT NULL,
  `q_origin_key` int DEFAULT NULL,
  `url` text,
  `type` varchar(50) DEFAULT NULL,
  `action` varchar(50) DEFAULT NULL,
  `antiphish_action` varchar(50) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `exempt` text,
  `web_proxy_profile` text,
  `referrer_host` text,
  `dns_address_family` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `policy_id` (`policy_id`),
  CONSTRAINT `web_filter_entries_ibfk_1` FOREIGN KEY (`policy_id`) REFERENCES `web_filter_policies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=54 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `web_filter_entries`
--

LOCK TABLES `web_filter_entries` WRITE;
/*!40000 ALTER TABLE `web_filter_entries` DISABLE KEYS */;
INSERT INTO `web_filter_entries` VALUES (1,1,8,'*202.189.250.115/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(2,1,1,'*.103.186.19.208/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(3,1,9,'*.202.189.250.115/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(4,1,3,'*.s2-download.xyz/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(5,1,4,'*.palits.in/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(6,1,5,'*.chromewebstore.google.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(7,2,1,'*accounts.google.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(8,2,3,'*.indiaantivirus.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(9,2,4,'*.bleepingcomputer.com','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(10,2,5,'*.thehackernews.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(11,2,6,'*.cyware.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(12,2,7,'*.thehackernews.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(13,2,8,'*.cyware.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(14,2,9,'*.portswigger.net/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(15,2,10,'*.chatgpt.com/*','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(16,3,1,'*.103.186.19.208/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(17,3,2,'*w21.npavnet.in/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(18,3,3,'*w4.npav.net/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(19,3,4,'*w5.npav.net/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(20,3,5,'*W11.CORPWEBCONTROL.COM/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(21,3,6,'*w16.corpwebcontrol.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(22,3,10,'*srv5.computerkolkata.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(23,3,8,'*202.189.250.96/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(24,3,9,'*meta.muzztech.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(25,3,11,'*103.186.19.208/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(26,3,12,'*dpgift.kg2.in/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(27,3,13,'*mm.kg2.in/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(28,4,1,'*.103.186.19.208/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(29,4,2,'*w21.npavnet.in/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(30,4,3,'*w4.npav.net/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(31,4,4,'*w5.npav.net/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(32,4,5,'*W11.CORPWEBCONTROL.COM/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(33,4,6,'*w16.corpwebcontrol.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(34,4,10,'*srv5.computerkolkata.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(35,4,8,'*202.189.250.96/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(36,4,9,'*meta.muzztech.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(37,4,11,'*103.186.19.208/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(38,5,1,'example.com','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(39,6,1,'dummy-init-entry.com','simple','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(40,7,1,'mktest','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(41,8,2,'maheshkadam.net','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(42,8,3,'maheshkadam.net','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(43,8,4,'maheshkadam.net','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(44,8,5,'chatgpt.com','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(45,10,1,'*accounts.google.com/*','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(46,10,3,'*.indiaantivirus.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(47,10,4,'*.bleepingcomputer.com','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(48,10,5,'*.thehackernews.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(49,10,6,'*.cyware.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(50,10,7,'*.thehackernews.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(51,10,8,'*.cyware.com/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(52,10,9,'*.portswigger.net/','wildcard','exempt',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4'),(53,10,10,'*.chatgpt.com/*','wildcard','block',NULL,'enable','av web-content activex-java-cookie dlp fortiguard range-block antiphish all','','','ipv4');
/*!40000 ALTER TABLE `web_filter_entries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `web_filter_policies`
--

DROP TABLE IF EXISTS `web_filter_policies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `web_filter_policies` (
  `id` int NOT NULL AUTO_INCREMENT,
  `q_origin_key` int DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `one_arm_ips_urlfilter` varchar(50) DEFAULT NULL,
  `ip_addr_block` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `web_filter_policies`
--

LOCK TABLES `web_filter_policies` WRITE;
/*!40000 ALTER TABLE `web_filter_policies` DISABLE KEYS */;
INSERT INTO `web_filter_policies` VALUES (1,2,'Auto-webfilter-urlfilter_j6j9vshgu','disable','disable'),(2,3,'Auto-webfilter-urlfilter_850y56drw','disable','disable'),(3,4,'Auto-webfilter-urlfilter_6a3qzwg17','disable','disable'),(4,5,'Auto-webfilter-urlfilter_fwt340vlk','disable','disable'),(5,6,'block-domain','disable','disable'),(6,8,'api_test_init','disable','disable'),(7,9,'api_test','disable','disable'),(8,10,'Auto-webfilter-urlfilter_2m65lzk6x','disable','disable'),(9,2,NULL,NULL,NULL),(10,3,'Auto-webfilter-urlfilter_850y56drw','disable','disable');
/*!40000 ALTER TABLE `web_filter_policies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `webfilterpolicyactions`
--

DROP TABLE IF EXISTS `webfilterpolicyactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `webfilterpolicyactions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `indate` datetime DEFAULT CURRENT_TIMESTAMP,
  `user` varchar(50) NOT NULL COMMENT 'Login ID of system admin (e.g., SushilN/AshokS)',
  `action` enum('allow','block') NOT NULL COMMENT '(allow =Add to WebFilter Policy Block, block=Add to WebFilter Policy Exclude',
  `domain` varchar(255) DEFAULT NULL,
  `url` varchar(2048) DEFAULT NULL,
  `srcip` varchar(45) DEFAULT NULL COMMENT 'Source IP (IPv4/IPv6, optional)',
  `destip` varchar(45) DEFAULT NULL COMMENT 'Destination IP (IPv4/IPv6, optional)',
  `rowtimestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `catname` varchar(100) DEFAULT NULL,
  `catid` int DEFAULT NULL,
  `corpid` varchar(15) DEFAULT NULL,
  `policyname` varchar(100) DEFAULT NULL,
  `policyid` int DEFAULT NULL,
  `comments` text,
  PRIMARY KEY (`id`),
  KEY `idx_user` (`user`),
  KEY `idx_action` (`action`),
  KEY `idx_domain` (`domain`),
  KEY `idx_policy` (`policyid`),
  KEY `idx_corp` (`corpid`),
  KEY `idx_timestamp` (`rowtimestamp`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Web Filter Policy Actions Log';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `webfilterpolicyactions`
--

LOCK TABLES `webfilterpolicyactions` WRITE;
/*!40000 ALTER TABLE `webfilterpolicyactions` DISABLE KEYS */;
INSERT INTO `webfilterpolicyactions` VALUES (1,'2025-08-04 18:14:25','AbhishekS','allow','assets.msn.com',NULL,NULL,NULL,'2025-08-04 12:44:25','Unknown',41,'PUN-N8052','Allow All and Category is on',NULL,'test');
/*!40000 ALTER TABLE `webfilterpolicyactions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `webfilterpolicyactionsv2`
--

DROP TABLE IF EXISTS `webfilterpolicyactionsv2`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `webfilterpolicyactionsv2` (
  `policyid` int NOT NULL AUTO_INCREMENT,
  `indate` datetime DEFAULT CURRENT_TIMESTAMP,
  `user` varchar(50) NOT NULL,
  `action` enum('1','2') NOT NULL COMMENT '0=Add to WebFilter Policy Block, 1=Add to WebFilter Policy Exclude',
  `domain` varchar(255) DEFAULT NULL,
  `catname` varchar(100) DEFAULT NULL,
  `catid` int DEFAULT NULL,
  `corpid` varchar(15) DEFAULT NULL,
  `policyname` varchar(100) DEFAULT NULL,
  `comments` text NOT NULL,
  PRIMARY KEY (`policyid`),
  KEY `idx_user` (`user`),
  KEY `idx_action` (`action`),
  KEY `idx_domain` (`domain`),
  KEY `idx_policy` (`policyid`),
  KEY `idx_corp` (`corpid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Web Filter Policy Actions Log';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `webfilterpolicyactionsv2`
--

LOCK TABLES `webfilterpolicyactionsv2` WRITE;
/*!40000 ALTER TABLE `webfilterpolicyactionsv2` DISABLE KEYS */;
/*!40000 ALTER TABLE `webfilterpolicyactionsv2` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'syslogfortigate'
--

--
-- Dumping routines for database 'syslogfortigate'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-18 18:27:35
