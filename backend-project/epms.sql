-- create and use the database
create database if not exists epms;
use epms;

-- users table (for login)
create table if not exists users (
  user_id int primary key auto_increment,
  username varchar(100) not null unique,
  password varchar(255) not null
);

-- department table
create table if not exists department (
  departement_code varchar(10) primary key,
  departement_name varchar(100) not null,
  gross_salary decimal(12, 2) not null
);

-- employee table
create table if not exists employee (
  employee_number int primary key auto_increment,
  first_name varchar(100) not null,
  last_name varchar(100) not null,
  position varchar(100) not null,
  address varchar(200) not null,
  telephone varchar(20) not null,
  gender enum('male', 'female') not null,
  hired_date date not null,
  departement_code varchar(10) not null,
  foreign key (departement_code) references department(departement_code)
);

-- salary table
create table if not exists salary (
  salary_id int primary key auto_increment,
  gross_salary decimal(12, 2) not null,
  total_deduction decimal(12, 2) not null,
  net_salary decimal(12, 2) not null,
  month varchar(20) not null,
  employee_number int not null,
  departement_code varchar(10) not null,
  foreign key (employee_number) references employee(employee_number),
  foreign key (departement_code) references department(departement_code)
);

-- insert default departments from the exam
insert ignore into department (departement_code, departement_name, gross_salary) values
  ('CW', 'Carwash', 300000),
  ('ST', 'Stock', 200000),
  ('MC', 'Mechanic', 450000),
  ('ADMS', 'Administration Staff', 600000);
