-- SHOW DATABASES;

-- select * from student ;

-- insert into student (id)
-- values (1);

-- insert into student (name,id)
-- values ('arjun',2),('denim',3);


-- select * from student ;

--  create a new table  user 

create table user (
    id varchar(50) primary key ,
    username varchar(100) unique,
    email varchar (200) unique not null,
    password  int not null
);

insert into user 
values 
("a", "ankit","@ankit420",1234),
("b", "arvind","@arvind21",9034),
("c", "arlinek","@arlinek80",1234),
("d", "methun","@methin1256",2341);

