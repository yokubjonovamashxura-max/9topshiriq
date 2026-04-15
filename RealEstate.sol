// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title RealEstate
 * @dev Ko'chmas mulklarni ro'yxatga olish, sotish va tarixini kuzatish tizimi
 */
contract RealEstate {
    enum PropertyType { House, Land, Office }

    struct TransferHistory {
        address from;
        address to;
        uint256 price;
        uint256 timestamp;
    }

    struct Property {
        uint256 id;
        string location;
        uint256 area; // kv/m
        PropertyType pType;
        string documentHash; // Hujjatning IPFS hashi
        address payable currentOwner;
        uint256 price;
        bool isForSale;
        bool exists;
    }

    address public admin;
    uint256 private _propertyIds;
    mapping(uint256 => Property) private properties;
    mapping(uint256 => TransferHistory[]) private auditTrail;

    event PropertyRegistered(uint256 id, string location, address owner);
    event PropertyListed(uint256 id, uint256 price);
    event PropertySold(uint256 indexed id, address indexed from, address indexed to, uint256 price);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Faqat admin uchun");
        _;
    }

    modifier onlyOwner(uint256 _id) {
        require(properties[_id].currentOwner == msg.sender, "Siz mulk egasi emassiz");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    // 1. Mulkni ro'yxatdan o'tkazish
    function registerProperty(
        string memory _location, 
        uint256 _area, 
        PropertyType _pType, 
        string memory _docHash
    ) public returns (uint256) {
        _propertyIds++;
        uint256 newId = _propertyIds;

        properties[newId].id = newId;
        properties[newId].location = _location;
        properties[newId].area = _area;
        properties[newId].pType = _pType;
        properties[newId].documentHash = _docHash;
        properties[newId].currentOwner = payable(msg.sender);
        properties[newId].isForSale = false;
        properties[newId].exists = true;

        emit PropertyRegistered(newId, _location, msg.sender);
        return newId;
    }

    // 2. Mulkni sotuvga qo'yish
    function listForSale(uint256 _id, uint256 _price) public onlyOwner(_id) {
        require(_price > 0, "Narx 0 dan katta bo'lishi kerak");
        properties[_id].price = _price;
        properties[_id].isForSale = true;
        emit PropertyListed(_id, _price);
    }

    // 3. Mulkni sotib olish
    function buyProperty(uint256 _id) public payable {
        Property storage property = properties[_id];
        require(property.exists, "Mulk topilmadi");
        require(property.isForSale, "Mulk sotuvda emas");
        require(msg.value >= property.price, "Mablag' yetarli emas");
        require(msg.sender != property.currentOwner, "O'z mulkingizni sotib ololmaysiz");

        address payable seller = property.currentOwner;
        uint256 salePrice = property.price;

        // Egalikni o'tkazish
        property.currentOwner = payable(msg.sender);
        property.isForSale = false;

        // Tarixni saqlash
        auditTrail[_id].push(TransferHistory({
            from: seller,
            to: msg.sender,
            price: salePrice,
            timestamp: block.timestamp
        }));

        // To'lovni sotuvchiga o'tkazish
        seller.transfer(msg.value);

        emit PropertySold(_id, seller, msg.sender, salePrice);
    }

    // 4. Mulk ma'lumotlarini va tarixini ko'rish
    function getProperty(uint256 _id) public view returns (
        Property memory details,
        TransferHistory[] memory history
    ) {
        require(properties[_id].exists, "Mulk topilmadi");
        return (properties[_id], auditTrail[_id]);
    }

    function isPropertyVerified(uint256 _id) public view returns (bool) {
        return properties[_id].exists;
    }
}
