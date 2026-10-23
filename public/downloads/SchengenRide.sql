USE [ucollect]
GO

/****** TABLE: User ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[User](
    [UID] [int] IDENTITY(1,1) NOT NULL,
    [UserName] [nvarchar](20) NOT NULL,
    [Password] [nvarchar](64) NOT NULL,
    [Email] [nvarchar](100) NOT NULL,
    [Phone] [nvarchar](20) NULL,
    [ProfilePictureURL] [nvarchar](200) NULL,
    [Rating] [float] NULL,
    [JoinDate] [datetime] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [UID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[User] ADD  DEFAULT (getdate()) FOR [JoinDate]
GO

/****** TABLE: Vehicle ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Vehicle](
    [VehicleID] [int] IDENTITY(1,1) NOT NULL,
    [UID] [int] NOT NULL,
    [Brand] [nvarchar](50) NOT NULL,
    [Model] [nvarchar](50) NOT NULL,
    [Color] [nvarchar](30) NOT NULL,
    [PlateNumber] [nvarchar](20) NOT NULL,
    [ComfortLevel] [int] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [VehicleID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Vehicle]  WITH CHECK ADD  CONSTRAINT [FK_Vehicle_User] FOREIGN KEY([UID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Vehicle] CHECK CONSTRAINT [FK_Vehicle_User]
GO

/****** TABLE: City ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[City](
    [CityID] [int] NOT NULL,
    [CityName] [nvarchar](50) NOT NULL,
    [CityXCoord] [float] NOT NULL,
    [CityYCoord] [float] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [CityID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

/****** TABLE: Route ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Route](
    [RouteID] [int] IDENTITY(1,1) NOT NULL,
    [UID] [int] NOT NULL,
    [StartCityID] [int] NOT NULL,
    [EndCityID] [int] NOT NULL,
    [Departure] [datetime] NOT NULL,
    [Arrival] [datetime] NULL,
    [AvailableSeats] [int] NOT NULL,
    [PricePerSeat] [decimal](6, 2) NOT NULL,
    [VehicleID] [int] NULL,
    [Description] [nvarchar](250) NULL,
    [Status] [nvarchar](20) NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [RouteID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Route]  WITH CHECK ADD  CONSTRAINT [FK_Route_EndCity] FOREIGN KEY([EndCityID])
REFERENCES [dbo].[City] ([CityID])
GO

ALTER TABLE [dbo].[Route] CHECK CONSTRAINT [FK_Route_EndCity]
GO

ALTER TABLE [dbo].[Route]  WITH CHECK ADD  CONSTRAINT [FK_Route_StartCity] FOREIGN KEY([StartCityID])
REFERENCES [dbo].[City] ([CityID])
GO

ALTER TABLE [dbo].[Route] CHECK CONSTRAINT [FK_Route_StartCity]
GO

ALTER TABLE [dbo].[Route]  WITH CHECK ADD  CONSTRAINT [FK_Route_User] FOREIGN KEY([UID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Route] CHECK CONSTRAINT [FK_Route_User]
GO

ALTER TABLE [dbo].[Route]  WITH CHECK ADD  CONSTRAINT [FK_Route_Vehicle] FOREIGN KEY([VehicleID])
REFERENCES [dbo].[Vehicle] ([VehicleID])
GO

ALTER TABLE [dbo].[Route] CHECK CONSTRAINT [FK_Route_Vehicle]
GO

/****** TABLE: Booking ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Booking](
    [BookingID] [int] IDENTITY(1,1) NOT NULL,
    [RouteID] [int] NOT NULL,
    [PassengerID] [int] NOT NULL,
    [BookingDate] [datetime] NOT NULL,
    [Status] [nvarchar](20) NOT NULL,
    [SeatsBooked] [int] NOT NULL,
    [PricePaid] [decimal](6, 2) NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [BookingID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Booking] ADD  DEFAULT (getdate()) FOR [BookingDate]
GO

ALTER TABLE [dbo].[Booking]  WITH CHECK ADD  CONSTRAINT [FK_Booking_Route] FOREIGN KEY([RouteID])
REFERENCES [dbo].[Route] ([RouteID])
GO

ALTER TABLE [dbo].[Booking] CHECK CONSTRAINT [FK_Booking_Route]
GO

ALTER TABLE [dbo].[Booking]  WITH CHECK ADD  CONSTRAINT [FK_Booking_User] FOREIGN KEY([PassengerID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Booking] CHECK CONSTRAINT [FK_Booking_User]
GO

/****** TABLE: Conversation ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Conversation](
    [ConversationID] [int] IDENTITY(1,1) NOT NULL,
    [Title] [nvarchar](100) NULL,
    [RouteID] [int] NULL,
    [CreatedBy] [int] NOT NULL,
    [CreatedAt] [datetime] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [ConversationID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Conversation] ADD  DEFAULT (getdate()) FOR [CreatedAt]
GO

ALTER TABLE [dbo].[Conversation]  WITH CHECK ADD  CONSTRAINT [FK_Conversation_Route] FOREIGN KEY([RouteID])
REFERENCES [dbo].[Route] ([RouteID])
GO

ALTER TABLE [dbo].[Conversation] CHECK CONSTRAINT [FK_Conversation_Route]
GO

ALTER TABLE [dbo].[Conversation]  WITH CHECK ADD  CONSTRAINT [FK_Conversation_User] FOREIGN KEY([CreatedBy])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Conversation] CHECK CONSTRAINT [FK_Conversation_User]
GO

/****** TABLE: ConversationParticipant ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[ConversationParticipant](
    [ConversationID] [int] NOT NULL,
    [UserID] [int] NOT NULL,
    [JoinedAt] [datetime] NOT NULL,
    [IsAdmin] [bit] NOT NULL,
    [LastSeenAt] [datetime] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [ConversationID] ASC,
    [UserID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[ConversationParticipant] ADD  DEFAULT (getdate()) FOR [JoinedAt]
GO

ALTER TABLE [dbo].[ConversationParticipant] ADD  DEFAULT ((0)) FOR [IsAdmin]
GO

ALTER TABLE [dbo].[ConversationParticipant] ADD  CONSTRAINT [DF_ConversationParticipant_LastSeenAt]  DEFAULT (getdate()) FOR [LastSeenAt]
GO

ALTER TABLE [dbo].[ConversationParticipant]  WITH CHECK ADD  CONSTRAINT [FK_ConvPart_Conversation] FOREIGN KEY([ConversationID])
REFERENCES [dbo].[Conversation] ([ConversationID])
GO

ALTER TABLE [dbo].[ConversationParticipant] CHECK CONSTRAINT [FK_ConvPart_Conversation]
GO

ALTER TABLE [dbo].[ConversationParticipant]  WITH CHECK ADD  CONSTRAINT [FK_ConvPart_User] FOREIGN KEY([UserID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[ConversationParticipant] CHECK CONSTRAINT [FK_ConvPart_User]
GO

/****** TABLE: Message ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Message](
    [MessageID] [int] IDENTITY(1,1) NOT NULL,
    [ConversationID] [int] NOT NULL,
    [SenderID] [int] NOT NULL,
    [MessageContent] [nvarchar](250) NOT NULL,
    [SentAt] [datetime] NOT NULL,
PRIMARY KEY CLUSTERED 
(
    [MessageID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Message] ADD  DEFAULT (getdate()) FOR [SentAt]
GO

ALTER TABLE [dbo].[Message]  WITH CHECK ADD  CONSTRAINT [FK_Message_Conversation] FOREIGN KEY([ConversationID])
REFERENCES [dbo].[Conversation] ([ConversationID])
GO

ALTER TABLE [dbo].[Message] CHECK CONSTRAINT [FK_Message_Conversation]
GO

ALTER TABLE [dbo].[Message]  WITH CHECK ADD  CONSTRAINT [FK_Message_User] FOREIGN KEY([SenderID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Message] CHECK CONSTRAINT [FK_Message_User]
GO

/****** TABLE: Itinerary ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Itinerary](
    [RouteID] [int] NOT NULL,
    [CityID] [int] NOT NULL,
    [StopOrder] [int] NOT NULL,
    [MinArrivalTime] [datetime] NULL,
    [MaximalDelay] [float] NULL,
PRIMARY KEY CLUSTERED 
(
    [RouteID] ASC,
    [CityID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF,
      ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON,
      OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Itinerary]  WITH CHECK ADD  CONSTRAINT [FK_Itinerary_City] FOREIGN KEY([CityID])
REFERENCES [dbo].[City] ([CityID])
GO

ALTER TABLE [dbo].[Itinerary] CHECK CONSTRAINT [FK_Itinerary_City]
GO

ALTER TABLE [dbo].[Itinerary]  WITH CHECK ADD  CONSTRAINT [FK_Itinerary_Route] FOREIGN KEY([RouteID])
REFERENCES [dbo].[Route] ([RouteID])
GO

ALTER TABLE [dbo].[Itinerary] CHECK CONSTRAINT [FK_Itinerary_Route]
GO

USE [ucollect]
GO

/****** Object:  Table [dbo].[Review]    Script Date: 01/02/2026 21.26.29 ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[Review](
	[ReviewID] [int] IDENTITY(1,1) NOT NULL,
	[RouteID] [int] NOT NULL,
	[ReviewerID] [int] NOT NULL,
	[ReviewedUserID] [int] NOT NULL,
	[Rating] [int] NOT NULL,
	[Comment] [nvarchar](250) NULL,
	[Date] [datetime] NOT NULL,
PRIMARY KEY CLUSTERED 
(
	[ReviewID] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Review] ADD  DEFAULT (getdate()) FOR [Date]
GO

ALTER TABLE [dbo].[Review]  WITH CHECK ADD  CONSTRAINT [FK_Review_ReviewedUser] FOREIGN KEY([ReviewedUserID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Review] CHECK CONSTRAINT [FK_Review_ReviewedUser]
GO

ALTER TABLE [dbo].[Review]  WITH CHECK ADD  CONSTRAINT [FK_Review_Reviewer] FOREIGN KEY([ReviewerID])
REFERENCES [dbo].[User] ([UID])
GO

ALTER TABLE [dbo].[Review] CHECK CONSTRAINT [FK_Review_Reviewer]
GO

ALTER TABLE [dbo].[Review]  WITH CHECK ADD  CONSTRAINT [FK_Review_Route] FOREIGN KEY([RouteID])
REFERENCES [dbo].[Route] ([RouteID])
GO

ALTER TABLE [dbo].[Review] CHECK CONSTRAINT [FK_Review_Route]
GO



